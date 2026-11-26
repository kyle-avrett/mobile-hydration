import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

import frontMatter from 'front-matter'
import type { Plugin } from 'vite'
import { z } from 'zod'

import type { Flow, FlowStep, Node } from '../src/data/types.ts'

const nodeSchema = z.object({
    id: z.string().refine((value) => value.trim().length > 0),
    icon: z.string(),
    name: z.string().refine((value) => value.trim().length > 0),
    category: z.string().nullish(),
    order: z.number().optional(),
    integrations: z.array(z.string()),
})

const flowSchema = z.object({
    id: z.string().refine((value) => value.trim().length > 0),
    name: z.string().refine((value) => value.trim().length > 0),
    order: z.number(),
    steps: z.array(z.unknown()),
})

const stepSchema: z.ZodType<FlowStep> = z.lazy(() =>
    z.union([
        z.object({
            node: z.string(),
            label: z.never().optional(),
            children: z.array(stepSchema).optional(),
        }),
        z.object({
            label: z.string().refine((value) => value.trim().length > 0),
            node: z.never().optional(),
            children: z.array(stepSchema).optional(),
        }),
    ]),
)

const stepsSchema = z.object({ steps: z.array(stepSchema) })

export default function contentPlugin(): Plugin {
    const moduleId = 'virtual:atlas-content'
    const resolvedId = `\0${moduleId}`

    let root: string

    return {
        name: 'atlas-content',
        configResolved(config) {
            root = config.root
        },
        configureServer(server) {
            const directories = ['nodes', 'flows', 'icons'].map((name) =>
                resolve(root, 'src/data', name),
            )

            server.watcher.add(directories)
            server.watcher.on('all', (event, path) => {
                if (!['add', 'change', 'unlink'].includes(event)) return
                if (!directories.some((directory) => path.startsWith(`${directory}/`))) return
                if (!/\.(md|svg)$/.test(path)) return

                const module = server.moduleGraph.getModuleById(resolvedId)

                if (module) server.moduleGraph.invalidateModule(module)

                server.ws.send({ type: 'full-reload' })
            })
        },
        resolveId(id) {
            if (id === moduleId) return resolvedId
        },
        load(id) {
            if (id !== resolvedId) return

            const nodeFiles: Record<string, string> = {}
            const flowFiles: Record<string, string> = {}

            for (const [directory, files] of [
                ['nodes', nodeFiles],
                ['flows', flowFiles],
            ] as const) {
                const absoluteDirectory = resolve(root, 'src/data', directory)

                for (const name of readdirSync(absoluteDirectory).sort()) {
                    if (!name.endsWith('.md')) continue

                    const path = resolve(absoluteDirectory, name)

                    this.addWatchFile(path)
                    files[`/src/data/${directory}/${name}`] = readFileSync(path, 'utf8')
                }
            }

            const iconDirectory = resolve(root, 'src/data/icons')
            const icons = new Set(readdirSync(iconDirectory))

            const nodeIds = new Set<string>()

            const entries = Object.entries(nodeFiles).map(([path, source]) => {
                try {
                    if (!frontMatter.test(source)) {
                        throw new Error('Missing frontmatter')
                    }

                    const { attributes, body } = frontMatter<unknown>(source)
                    const { id, name, icon, category, order, integrations } =
                        nodeSchema.parse(attributes)

                    if (!icons.has(`${icon}.svg`)) {
                        throw new Error(`Unknown icon "${icon}"`)
                    }

                    if (nodeIds.has(id)) {
                        throw new Error(`Duplicate node id "${id}"`)
                    }

                    nodeIds.add(id)

                    return {
                        node: {
                            id,
                            name,
                            icon,
                            category: category?.trim() || undefined,
                            integrationIds: integrations,
                            markdown: body,
                        } satisfies Node,
                        order: order ?? Infinity,
                        path,
                    }
                } catch (cause) {
                    const message = cause instanceof Error ? cause.message : String(cause)

                    throw new Error(`Invalid node in ${path}: ${message}`, { cause })
                }
            })

            for (const { node, path } of entries) {
                for (const target of node.integrationIds) {
                    if (!nodeIds.has(target)) {
                        throw new Error(
                            `Unknown integration "${target}" for node "${node.id}" in ${path}`,
                        )
                    }
                }
            }

            const nodes: Node[] = entries
                .sort((a, b) => a.order - b.order)
                .map(({ node }) => node)

            const flowIds = new Set<string>()

            const flows: Flow[] = Object.entries(flowFiles).map(([path, source]) => {
                try {
                    if (!frontMatter.test(source)) {
                        throw new Error('Missing frontmatter')
                    }

                    const { attributes, body } = frontMatter<unknown>(source)
                    const metadata = flowSchema.parse(attributes)

                    if (flowIds.has(metadata.id)) {
                        throw new Error(`Duplicate flow id "${metadata.id}"`)
                    }

                    flowIds.add(metadata.id)

                    const references = new Set<string>()
                    const pending = metadata.steps.map((step, index) => ({
                        step,
                        location: `steps[${index}]`,
                    }))
                    const visited = new Set<object>()

                    while (pending.length > 0) {
                        const { step, location } = pending.pop()!

                        if (!step || typeof step !== 'object' || Array.isArray(step)) {
                            throw new Error(`Invalid flow step at ${location}`)
                        }

                        if (visited.has(step)) {
                            throw new Error(
                                `Repeated or circular YAML reference at ${location}`,
                            )
                        }

                        visited.add(step)

                        if ('node' in step && typeof step.node === 'string') {
                            if (!nodeIds.has(step.node)) {
                                throw new Error(`Unknown node "${step.node}" at ${location}`)
                            }

                            references.add(step.node)
                        }

                        if ('children' in step && Array.isArray(step.children)) {
                            pending.push(
                                ...step.children.map((child: unknown, index: number) => ({
                                    step: child,
                                    location: `${location}.children[${index}]`,
                                })),
                            )
                        }
                    }

                    const { steps } = stepsSchema.parse(metadata)

                    return {
                        id: metadata.id,
                        name: metadata.name,
                        order: metadata.order,
                        steps,
                        nodeIds: [...references],
                        markdown: body,
                    }
                } catch (cause) {
                    const message = cause instanceof Error ? cause.message : String(cause)

                    throw new Error(`Invalid flow in ${path}: ${message}`, { cause })
                }
            })

            flows.sort((a, b) => a.order - b.order)

            const iconNames = [...new Set(nodes.map((node) => node.icon))]
            const imports = iconNames.map((name, index) => {
                const path = JSON.stringify(`/src/data/icons/${name}.svg?url`)

                return `import icon${index} from ${path}`
            })
            const serializedNodes = nodes.map((node) => {
                const { icon, ...data } = node

                return `{...${JSON.stringify(data)},icon:icon${iconNames.indexOf(icon)}}`
            })

            return [
                ...imports,
                `export const nodes = [${serializedNodes.join(',')}]`,
                `export const flows = ${JSON.stringify(flows)}`,
            ].join('\n')
        },
    }
}

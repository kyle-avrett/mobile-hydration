import frontMatter from 'front-matter'
import { z } from 'zod'

import nodes from '~/data/nodes'

export type FlowStep = ({ node: string; label?: never } | { label: string; node?: never }) & {
    children?: FlowStep[]
}

export interface Flow {
    id: string
    name: string
    order: number
    steps: FlowStep[]
    nodeIds: string[]
    markdown: string
}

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

const markdownFiles = import.meta.glob<string>('/src/data/flows/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
})

const nodeIds = new Set(nodes.map((node) => node.id))
const flowIds = new Set<string>()

const flows: Flow[] = Object.entries(markdownFiles).map(([path, source]) => {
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
                throw new Error(`Repeated or circular YAML reference at ${location}`)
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
        throw new Error(
            `Invalid flow in ${path}: ${cause instanceof Error ? cause.message : String(cause)}`,
            { cause },
        )
    }
})

flows.sort((a, b) => a.order - b.order)

export default flows

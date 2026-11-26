import frontMatter from 'front-matter'
import { z } from 'zod'

export interface Node {
    id: string
    icon: string
    name: string
    category?: string
    integrationIds: string[]
    markdown: string
}

const nodeSchema = z.object({
    id: z.string().refine((value) => value.trim().length > 0),
    icon: z.string(),
    name: z.string().refine((value) => value.trim().length > 0),
    category: z.string().nullish(),
    order: z.number().optional(),
    integrations: z.array(z.string()),
})

const markdownFiles = import.meta.glob<string>('/src/data/nodes/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
})

const icons = import.meta.glob<string>('/src/data/icons/*.svg', {
    query: '?url',
    import: 'default',
    eager: true,
})

const nodeIds = new Set<string>()

const entries = Object.entries(markdownFiles).map(([path, source]) => {
    try {
        if (!frontMatter.test(source)) {
            throw new Error('Missing frontmatter')
        }

        const { attributes, body } = frontMatter<unknown>(source)
        const { id, name, icon, category, order, integrations } = nodeSchema.parse(attributes)
        const iconUrl = icons[`/src/data/icons/${icon}.svg`]

        if (!iconUrl) {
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
                icon: iconUrl,
                category: category?.trim() || undefined,
                integrationIds: integrations,
                markdown: body,
            } satisfies Node,
            order: order ?? Infinity,
            path,
        }
    } catch (cause) {
        throw new Error(
            `Invalid node in ${path}: ${cause instanceof Error ? cause.message : String(cause)}`,
            { cause },
        )
    }
})

for (const { node, path } of entries) {
    for (const target of node.integrationIds) {
        if (!nodeIds.has(target)) {
            throw new Error(`Unknown integration "${target}" for node "${node.id}" in ${path}`)
        }
    }
}

const nodes: Node[] = entries.sort((a, b) => a.order - b.order).map(({ node }) => node)

export default nodes

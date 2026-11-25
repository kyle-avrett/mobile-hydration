import { parse } from 'yaml'

export interface Node {
    id: string
    icon: string
    name: string
    category?: string
}

interface Frontmatter {
    id: string
    icon: string
    name: string
    category?: string | null
    order?: number
    integrations: string[]
}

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

export const markdown: Record<string, string> = {}
export const integrations: Record<string, string[]> = {}

const entries = Object.entries(markdownFiles).map(([path, source]) => {
    const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)

    if (!match) {
        throw new Error(`Missing frontmatter in ${path}`)
    }

    const metadata = parse(match[1]) as Frontmatter | null

    if (
        !metadata ||
        typeof metadata.id !== 'string' ||
        !metadata.id.trim() ||
        typeof metadata.name !== 'string' ||
        !metadata.name.trim() ||
        typeof metadata.icon !== 'string' ||
        (metadata.category != null && typeof metadata.category !== 'string') ||
        !Array.isArray(metadata.integrations) ||
        !metadata.integrations.every((id) => typeof id === 'string') ||
        (metadata.order !== undefined && !Number.isFinite(metadata.order))
    ) {
        throw new Error(`Invalid node metadata in ${path}`)
    }

    const { id, name, icon, category, order } = metadata
    const iconUrl = icons[`/src/data/icons/${icon}.svg`]

    if (!iconUrl) {
        throw new Error(`Unknown icon "${icon}" in ${path}`)
    }

    if (Object.hasOwn(markdown, id)) {
        throw new Error(`Duplicate node id "${id}" in ${path}`)
    }

    markdown[id] = source.slice(match[0].length).replace(/^\r?\n/, '')
    integrations[id] = metadata.integrations

    return {
        node: { id, name, icon: iconUrl, category: category?.trim() || undefined },
        order: order ?? Infinity,
    }
})

for (const [id, targets] of Object.entries(integrations)) {
    for (const target of targets) {
        if (!Object.hasOwn(markdown, target)) {
            throw new Error(`Unknown integration "${target}" for node "${id}"`)
        }
    }
}

const nodes: Node[] = entries.sort((a, b) => a.order - b.order).map(({ node }) => node)

export default nodes

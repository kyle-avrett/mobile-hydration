import { parse } from 'yaml'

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

const markdownFiles = import.meta.glob<string>('/src/data/flows/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
})

const nodeIds = new Set(nodes.map((node) => node.id))
const flowIds = new Set<string>()

const flows: Flow[] = Object.entries(markdownFiles).map(([path, source]) => {
    const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)

    if (!match) {
        throw new Error(`Missing frontmatter in ${path}`)
    }

    let metadata: unknown

    try {
        metadata = parse(match[1])
    } catch (cause) {
        throw new Error(`Invalid flow frontmatter in ${path}`, { cause })
    }

    if (
        !metadata ||
        typeof metadata !== 'object' ||
        !('id' in metadata) ||
        typeof metadata.id !== 'string' ||
        !metadata.id.trim() ||
        !('name' in metadata) ||
        typeof metadata.name !== 'string' ||
        !metadata.name.trim() ||
        !('order' in metadata) ||
        typeof metadata.order !== 'number' ||
        !Number.isFinite(metadata.order) ||
        !('steps' in metadata) ||
        !Array.isArray(metadata.steps)
    ) {
        throw new Error(`Invalid flow metadata in ${path}`)
    }

    if (flowIds.has(metadata.id)) {
        throw new Error(`Duplicate flow id "${metadata.id}" in ${path}`)
    }

    flowIds.add(metadata.id)

    const references = new Set<string>()
    const pending: { step: unknown; location: string }[] = metadata.steps.map(
        (step: unknown, index: number) => ({ step, location: `steps[${index}]` }),
    )
    const visited = new Set<object>()

    while (pending.length > 0) {
        const { step, location } = pending.pop()!

        if (!step || typeof step !== 'object' || Array.isArray(step)) {
            throw new Error(`Invalid flow step at ${location} in ${path}`)
        }

        if (visited.has(step)) {
            throw new Error(`Repeated or circular YAML reference at ${location} in ${path}`)
        }

        visited.add(step)

        if ('node' in step === 'label' in step) {
            throw new Error(`Expected exactly one of node or label at ${location} in ${path}`)
        }

        if ('node' in step) {
            if (typeof step.node !== 'string' || !nodeIds.has(step.node)) {
                throw new Error(
                    `Unknown node "${String(step.node)}" at ${location} in ${path}`,
                )
            }

            references.add(step.node)
        } else if (
            !('label' in step) ||
            typeof step.label !== 'string' ||
            !step.label.trim()
        ) {
            throw new Error(`Invalid label at ${location} in ${path}`)
        }

        if ('children' in step) {
            if (!Array.isArray(step.children)) {
                throw new Error(`Invalid children at ${location} in ${path}`)
            }

            pending.push(
                ...step.children.map((child: unknown, index: number) => ({
                    step: child,
                    location: `${location}.children[${index}]`,
                })),
            )
        }
    }

    return {
        id: metadata.id,
        name: metadata.name,
        order: metadata.order,
        steps: metadata.steps as FlowStep[],
        nodeIds: [...references],
        markdown: source.slice(match[0].length),
    }
})

flows.sort((a, b) => a.order - b.order)

export default flows

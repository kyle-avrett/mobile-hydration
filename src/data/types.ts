export interface Node {
    id: string
    icon: string
    name: string
    category?: string
    integrationIds: string[]
    markdown: string
}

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

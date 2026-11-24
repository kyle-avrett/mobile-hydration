import type { Node as NodeData } from '~/data/markdown'

interface NodeProps {
    node: NodeData
    selected: boolean
    onClick: () => void
    compact?: boolean
}

export default function Node({ node, selected, onClick, compact = false }: NodeProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex cursor-pointer items-center rounded-lg border
                bg-white text-left hover:bg-gray-50
                ${compact ? 'p-3 text-sm' : 'p-4'}
                ${selected ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-200'}`}
        >
            <span className={`flex items-center ${compact ? 'gap-2' : 'gap-3'}`}>
                <img
                    src={node.icon}
                    className={`shrink-0 object-contain ${compact ? 'h-5 w-5' : 'h-6 w-6'}`}
                />
                <span>{node.name}</span>
            </span>
        </button>
    )
}

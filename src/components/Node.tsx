import type { MouseEventHandler } from 'react'

import type { Node as NodeData } from '~/data/map'

interface NodeProps {
    node: NodeData
    selected: boolean
    onClick: MouseEventHandler<HTMLButtonElement>
}

export default function Node({ node, selected, onClick }: NodeProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-expanded={selected}
            aria-controls={selected ? 'node-drawer' : undefined}
            aria-haspopup="dialog"
            className={`flex cursor-pointer items-center gap-3 rounded-lg border
                bg-white p-4 text-left hover:bg-gray-50 focus-visible:outline-2
                focus-visible:outline-offset-2 focus-visible:outline-blue-600
                ${selected ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-200'}`}
        >
            <img src={node.icon} alt="" className="h-6 w-6 shrink-0 object-contain" />
            <span>{node.name}</span>
        </button>
    )
}

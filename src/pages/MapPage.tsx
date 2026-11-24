import { useOutletContext } from 'react-router'

import Node from '~/components/Node'
import nodes from '~/data/markdown'
import type { Context } from '~/layouts/Layout'

export default function MapPage() {
    const { selectedNode, selectNode } = useOutletContext<Context>()

    return (
        <div className="h-full overflow-y-auto p-4">
            <div
                className={`flex flex-wrap gap-8 justify-center ${
                    selectedNode && 'min-h-full items-center'
                }`}
            >
                {(selectedNode ? [selectedNode] : nodes).map((node) => (
                    <div key={node.id} className="grid w-72 max-w-full content-start">
                        <Node
                            node={node}
                            selected={selectedNode?.id === node.id}
                            onClick={() => selectNode(node)}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

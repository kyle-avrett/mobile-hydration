import { useOutletContext } from 'react-router'

import Node from '~/components/Node'
import nodes from '~/data/markdown'
import type { Context } from '~/layouts/Layout'

export default function MapPage() {
    const { selectedNode, selectNode } = useOutletContext<Context>()

    return (
        <div className="h-full">
            <div className="h-full overflow-y-auto p-4">
                <div className="flex flex-wrap items-start gap-4">
                    {nodes.map((node) => (
                        <Node
                            key={node.id}
                            node={node}
                            selected={selectedNode?.id === node.id}
                            onClick={() => selectNode(node)}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

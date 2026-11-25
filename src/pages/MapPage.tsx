import { useOutletContext } from 'react-router'

import Node from '~/components/Node'
import nodes from '~/data/nodes'
import type { LayoutContext } from '~/layouts/Layout'

export default function MapPage() {
    const { highlightedNodeIds, selectNode } = useOutletContext<LayoutContext>()

    return (
        <div className="h-full overflow-y-auto p-4">
            <div className={`flex flex-wrap gap-8 justify-center`}>
                {nodes.map((node) => (
                    <div key={node.id} className="grid w-72 max-w-full content-start">
                        <Node
                            node={node}
                            selected={highlightedNodeIds.includes(node.id)}
                            onClick={() => selectNode(node)}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

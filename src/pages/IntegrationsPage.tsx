import { useOutletContext } from 'react-router'

import Node from '~/components/Node'
import nodes, { integrations } from '~/data/nodes'
import type { LayoutContext } from '~/layouts/Layout'

import styles from '~/styles/IntegrationsPage.module.css'

const nodesById = Object.fromEntries(nodes.map((node) => [node.id, node]))

export default function IntegrationsPage() {
    const { selectedNode, selectedFlow, highlightedNodeIds, selectNode } =
        useOutletContext<LayoutContext>()

    return (
        <div className="h-full overflow-y-auto p-4">
            <div
                className={`flex flex-wrap gap-8 justify-center ${
                    (selectedNode || selectedFlow) && 'min-h-full'
                }`}
            >
                {nodes
                    .filter((node) =>
                        selectedFlow
                            ? selectedFlow.nodeIds.includes(node.id)
                            : !selectedNode ||
                              node.id === selectedNode.id ||
                              integrations[node.id].includes(selectedNode.id),
                    )
                    .map((node) => {
                        const children = integrations[node.id]

                        return (
                            <div key={node.id} className="grid w-72 max-w-full content-start">
                                <Node
                                    node={node}
                                    selected={highlightedNodeIds.includes(node.id)}
                                    onClick={() => selectNode(node)}
                                />
                                {children.length > 0 && (
                                    <div className="ml-6">
                                        {children.map((id) => (
                                            <div key={id} className={styles.child}>
                                                <Node
                                                    node={nodesById[id]}
                                                    selected={highlightedNodeIds.includes(id)}
                                                    onClick={() => selectNode(nodesById[id])}
                                                    compact
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )
                    })}
            </div>
        </div>
    )
}

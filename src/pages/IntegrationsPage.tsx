import { useOutletContext } from 'react-router'

import Node from '~/components/Node'
import nodes, { integrations } from '~/data/nodes'
import type { LayoutContext } from '~/layouts/Layout'

import styles from '~/styles/IntegrationsPage.module.css'

const nodesById = Object.fromEntries(nodes.map((node) => [node.id, node]))

export default function IntegrationsPage() {
    const { selectedNode, selectNode } = useOutletContext<LayoutContext>()

    return (
        <div className="h-full overflow-y-auto p-4">
            <div
                className={`flex flex-wrap gap-8 justify-center ${
                    selectedNode && 'min-h-full'
                }`}
            >
                {nodes
                    .filter(
                        (node) =>
                            !selectedNode ||
                            node.id === selectedNode.id ||
                            integrations[node.id].includes(selectedNode.id),
                    )
                    .map((node) => (
                        <div key={node.id} className="grid w-72 max-w-full content-start">
                            <Node
                                node={node}
                                selected={selectedNode?.id === node.id}
                                onClick={() => selectNode(node)}
                            />
                            {integrations[node.id].length > 0 && (
                                <div className="ml-6">
                                    {integrations[node.id].map((id) => (
                                        <div key={id} className={styles.child}>
                                            <Node
                                                node={nodesById[id]}
                                                selected={selectedNode?.id === id}
                                                onClick={() => selectNode(nodesById[id])}
                                                compact
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
            </div>
        </div>
    )
}

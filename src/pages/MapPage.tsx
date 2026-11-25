import { useOutletContext } from 'react-router'

import Node from '~/components/Node'
import nodes from '~/data/nodes'
import type { Node as NodeData } from '~/data/nodes'
import type { LayoutContext } from '~/layouts/Layout'
import styles from '~/styles/MapPage.module.css'

const categoryStyles = new Map([
    ['External', '[--group-color:var(--color-amber-500)]'],
    ['Internal', '[--group-color:var(--color-blue-500)]'],
])

const categories = new Map<string, NodeData[]>()

for (const node of nodes) {
    const category = node.category ?? 'Uncategorized'
    const group = categories.get(category)

    if (group) {
        group.push(node)
    } else {
        categories.set(category, [node])
    }
}

const groups = [...categories].sort(
    ([a], [b]) => Number(a === 'Uncategorized') - Number(b === 'Uncategorized'),
)

export default function MapPage() {
    const { highlightedNodeIds, selectNode } = useOutletContext<LayoutContext>()

    return (
        <div className="h-full overflow-y-auto p-4">
            <div className={styles.groups}>
                {groups.map(([category, categoryNodes]) => (
                    <section
                        key={category}
                        className={`${styles.group} ${
                            categoryStyles.get(category) ??
                            '[--group-color:var(--color-stone-400)]'
                        }`}
                    >
                        <h2 className={`${styles.label} text-gray-700`}>{category}</h2>
                        <div className={styles.nodes}>
                            {categoryNodes.map((node) => (
                                <div key={node.id} className={styles.node}>
                                    <Node
                                        node={node}
                                        selected={highlightedNodeIds.includes(node.id)}
                                        onClick={() => selectNode(node)}
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    )
}

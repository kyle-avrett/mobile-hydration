import { useCallback, useRef, useState } from 'react'

import Node from '~/components/Node'
import NodeDrawer from '~/components/NodeDrawer'
import nodes from '~/data/map'
import type { Node as NodeData } from '~/data/map'

const markdownFiles = import.meta.glob<string>('/src/data/markdown/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
})

export default function HomePage() {
    const [selectedNode, setSelectedNode] = useState<NodeData | null>(null)
    const triggerRef = useRef<HTMLButtonElement | null>(null)

    const closeDrawer = useCallback(() => {
        setSelectedNode(null)
        triggerRef.current?.focus()
    }, [])

    const markdown = selectedNode
        ? markdownFiles[`/src/data/markdown/${selectedNode.id}.md`]
        : undefined

    return (
        <>
            <div
                className={`flex flex-wrap items-start gap-4 p-4
                    ${selectedNode ? 'md:pr-[29rem]' : ''}`}
            >
                {nodes.map((node) => (
                    <Node
                        key={node.id}
                        node={node}
                        selected={selectedNode?.id === node.id}
                        onClick={(event) => {
                            triggerRef.current = event.currentTarget
                            setSelectedNode(node)
                        }}
                    />
                ))}
            </div>
            {selectedNode && (
                <NodeDrawer node={selectedNode} markdown={markdown} onClose={closeDrawer} />
            )}
        </>
    )
}

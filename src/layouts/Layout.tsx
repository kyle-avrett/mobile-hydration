import { useState } from 'react'
import { Outlet } from 'react-router'

import Navbar from '~/components/Navbar'
import NodeDrawer from '~/components/NodeDrawer'
import { markdown as markdownFiles } from '~/data/nodes'
import type { Node } from '~/data/nodes'

export interface LayoutContext {
    selectedNode: Node | null
    selectNode: (node: Node) => void
}

export default function Layout() {
    const [selectedNode, setSelectedNode] = useState<Node | null>(null)
    const markdown = selectedNode ? markdownFiles[selectedNode.id] : undefined

    return (
        <div className="flex h-dvh flex-col overflow-hidden md:flex-row">
            <main className="flex min-h-0 min-w-0 flex-1 flex-col">
                <Navbar />
                <div className="relative min-h-0 flex-1">
                    <Outlet
                        context={
                            {
                                selectedNode,
                                selectNode: setSelectedNode,
                            } satisfies LayoutContext
                        }
                    />
                </div>
            </main>
            <NodeDrawer
                node={selectedNode}
                markdown={markdown}
                onClear={() => setSelectedNode(null)}
            />
        </div>
    )
}

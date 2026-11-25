import { useState } from 'react'
import { Outlet } from 'react-router'

import Navbar from '~/components/Navbar'
import NodeDrawer from '~/components/NodeDrawer'
import type { Flow } from '~/data/flows'
import { markdown as markdownFiles } from '~/data/nodes'
import type { Node } from '~/data/nodes'

type Selection = { type: 'node'; node: Node } | { type: 'flow'; flow: Flow } | null

export interface LayoutContext {
    selectedNode: Node | null
    selectedFlow: Flow | null
    highlightedNodeIds: string[]
    selectNode: (node: Node) => void
    selectFlow: (flow: Flow) => void
}

export default function Layout() {
    const [selection, setSelection] = useState<Selection>(null)
    const selectedNode = selection?.type === 'node' ? selection.node : null
    const selectedFlow = selection?.type === 'flow' ? selection.flow : null
    const selectedItem = selectedNode ?? selectedFlow
    const highlightedNodeIds = selectedFlow?.nodeIds ?? (selectedNode ? [selectedNode.id] : [])
    const markdown =
        selectedFlow?.markdown ?? (selectedNode ? markdownFiles[selectedNode.id] : undefined)

    return (
        <div className="flex h-dvh flex-col overflow-hidden md:flex-row">
            <main className="flex min-h-0 min-w-0 flex-1 flex-col">
                <Navbar hasSelection={selection !== null} onClear={() => setSelection(null)} />
                <div className="relative min-h-0 flex-1">
                    <Outlet
                        context={
                            {
                                selectedNode,
                                selectedFlow,
                                highlightedNodeIds,
                                selectNode: (node) => setSelection({ type: 'node', node }),
                                selectFlow: (flow) => setSelection({ type: 'flow', flow }),
                            } satisfies LayoutContext
                        }
                    />
                </div>
            </main>
            <NodeDrawer
                item={selectedItem}
                contentKey={selection ? `${selection.type}:${selectedItem!.id}` : undefined}
                markdown={markdown}
                onClear={() => setSelection(null)}
            />
        </div>
    )
}

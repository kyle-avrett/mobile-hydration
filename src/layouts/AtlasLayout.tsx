import { useCallback, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'

import NodeDrawer from '~/components/NodeDrawer'
import type { Node } from '~/data/map'

const markdownFiles = import.meta.glob<string>('/src/data/markdown/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
})

export interface AtlasContext {
    selectedNode: Node | null
    selectNode: (node: Node, trigger: HTMLButtonElement) => void
}

export default function AtlasLayout() {
    const { pathname } = useLocation()

    return <AtlasViewport key={pathname} />
}

function AtlasViewport() {
    const [selectedNode, setSelectedNode] = useState<Node | null>(null)
    const triggerRef = useRef<HTMLButtonElement | null>(null)

    const closeDrawer = useCallback(() => {
        setSelectedNode(null)
        if (triggerRef.current?.isConnected) {
            triggerRef.current.focus()
        }
    }, [])

    const selectNode = (node: Node, trigger: HTMLButtonElement) => {
        triggerRef.current = trigger
        setSelectedNode(node)
    }

    const markdown = selectedNode
        ? markdownFiles[`/src/data/markdown/${selectedNode.id}.md`]
        : undefined

    return (
        <div className="flex h-dvh overflow-hidden">
            <main className="flex min-w-0 flex-1 flex-col">
                <header className="flex shrink-0 justify-center p-4">
                    <nav
                        aria-label="Atlas views"
                        className="flex rounded-lg border border-gray-200 bg-white p-1"
                    >
                        {[
                            { to: '/', name: 'Map' },
                            { to: '/integrations', name: 'Integrations' },
                            { to: '/flows', name: 'Flows' },
                        ].map((view) => (
                            <NavLink
                                key={view.to}
                                to={view.to}
                                end
                                className={({ isActive }) => `rounded-md px-4 py-2
                                    focus-visible:outline-2 focus-visible:outline-offset-2
                                    focus-visible:outline-blue-600
                                    ${
                                        isActive
                                            ? 'bg-gray-100 text-gray-950'
                                            : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                {view.name}
                            </NavLink>
                        ))}
                    </nav>
                </header>
                <div className="relative min-h-0 flex-1">
                    <Outlet context={{ selectedNode, selectNode } satisfies AtlasContext} />
                </div>
            </main>
            {selectedNode && (
                <NodeDrawer node={selectedNode} markdown={markdown} onClose={closeDrawer} />
            )}
        </div>
    )
}

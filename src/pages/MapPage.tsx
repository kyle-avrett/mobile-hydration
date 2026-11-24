import Fuse from 'fuse.js/basic'
import { useState } from 'react'
import { useOutletContext } from 'react-router'

import Node from '~/components/Node'
import nodes from '~/data/markdown'
import type { AtlasContext } from '~/layouts/AtlasLayout'

const search = new Fuse(nodes, {
    keys: ['name'],
    threshold: 0.35,
    ignoreLocation: true,
})

export default function MapPage() {
    const { selectedNode, selectNode } = useOutletContext<AtlasContext>()
    const [query, setQuery] = useState('')

    const matches = query.trim()
        ? new Set(search.search(query.trim()).map(({ item }) => item.id))
        : null

    return (
        <div className="relative h-full">
            <div className="h-full overflow-y-auto p-4 pb-28">
                <div className="flex flex-wrap items-start gap-4">
                    {nodes.map((node) => (
                        <Node
                            key={node.id}
                            node={node}
                            selected={selectedNode?.id === node.id}
                            dimmed={matches !== null && !matches.has(node.id)}
                            onClick={(event) => selectNode(node, event.currentTarget)}
                        />
                    ))}
                </div>
            </div>
            <div className="absolute inset-x-4 bottom-4 mx-auto max-w-sm">
                <input
                    type="search"
                    aria-label="Search nodes"
                    placeholder="Search nodes…"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3
                        shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2
                        focus-visible:outline-blue-600"
                />
            </div>
        </div>
    )
}

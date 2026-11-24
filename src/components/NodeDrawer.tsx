import { useEffect, useRef } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import styles from './NodeDrawer.module.css'

import type { Node } from '~/data/markdown'

interface NodeDrawerProps {
    node: Node
    markdown: string | undefined
    onClose: () => void
}

export default function NodeDrawer({ node, markdown, onClose }: NodeDrawerProps) {
    const closeButtonRef = useRef<HTMLButtonElement | null>(null)

    useEffect(() => {
        closeButtonRef.current?.focus()
    }, [])

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && !event.defaultPrevented) {
                event.preventDefault()
                onClose()
            }
        }

        document.addEventListener('keydown', handleKeyDown)

        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [onClose])

    return (
        <aside
            id="node-drawer"
            role="dialog"
            aria-modal={false}
            aria-labelledby="node-drawer-title"
            className="fixed inset-y-0 right-0 z-10 flex w-full flex-col border-l
                border-gray-200 bg-white shadow-xl md:static md:w-[28rem] md:shrink-0"
        >
            <div
                className="flex items-center justify-between gap-4 border-b
                    border-gray-200 p-4"
            >
                <h2
                    id="node-drawer-title"
                    className="min-w-0 text-lg font-semibold wrap-anywhere"
                >
                    {node.name}
                </h2>
                <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    className="shrink-0 cursor-pointer rounded px-3 py-2 hover:bg-gray-100
                        focus-visible:outline-2 focus-visible:outline-offset-2
                        focus-visible:outline-blue-600"
                >
                    Close
                </button>
            </div>
            <div key={node.id} className="min-h-0 flex-1 overflow-y-auto p-4">
                {markdown?.trim() ? (
                    <div className={styles.markdownContent}>
                        <Markdown remarkPlugins={[remarkGfm]} skipHtml>
                            {markdown}
                        </Markdown>
                    </div>
                ) : (
                    <p>Content unavailable.</p>
                )}
            </div>
        </aside>
    )
}

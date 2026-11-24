import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import xIcon from '~/assets/x.svg'

import styles from './NodeDrawer.module.css'

import type { Node } from '~/data/markdown'

interface NodeDrawerProps {
    node: Node | null
    markdown: string | undefined
    onClear: () => void
}

export default function NodeDrawer({ node, markdown, onClear }: NodeDrawerProps) {
    return (
        <aside
            className={`${node ? 'flex' : 'hidden'} h-1/2 min-h-0 w-full shrink-0 flex-col
                border-t border-gray-200 bg-white md:flex md:h-auto md:w-[28rem]
                md:border-t-0 md:border-l`}
        >
            {node ? (
                <>
                    <div
                        className="flex shrink-0 items-center justify-between gap-4
                            border-b border-gray-200 p-4"
                    >
                        <h2 className="text-lg font-semibold wrap-anywhere">{node.name}</h2>
                        <button
                            type="button"
                            onClick={onClear}
                            title="Clear selection"
                            className="shrink-0 cursor-pointer rounded-lg border
                                border-gray-200 p-2 hover:bg-gray-50"
                        >
                            <img src={xIcon} className="h-5 w-5" />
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
                </>
            ) : (
                <div className="flex flex-1 items-center justify-center p-4 text-gray-500">
                    <p>Select a node to view its content.</p>
                </div>
            )}
        </aside>
    )
}

import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import styles from './NodeDrawer.module.css'

import type { Node } from '~/data/markdown'

interface NodeDrawerProps {
    node: Node | null
    markdown: string | undefined
}

export default function NodeDrawer({ node, markdown }: NodeDrawerProps) {
    return (
        <aside
            className="flex h-1/2 min-h-0 w-full shrink-0 flex-col border-t border-gray-200
                bg-white md:h-auto md:w-[28rem] md:border-t-0 md:border-l"
        >
            {node ? (
                <>
                    <div className="shrink-0 border-b border-gray-200 p-4">
                        <h2 className="text-lg font-semibold wrap-anywhere">{node.name}</h2>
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

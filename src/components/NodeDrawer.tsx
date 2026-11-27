import { useState } from 'react'
import type { CSSProperties } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import xIcon from '~/assets/x.svg'
import DragHandle from '~/components/DragHandle'

import styles from '~/styles/NodeDrawer.module.css'

interface NodeDrawerProps {
    item: { name: string } | null
    contentKey: string | undefined
    markdown: string | undefined
    onClear: () => void
}

export default function NodeDrawer({ item, contentKey, markdown, onClear }: NodeDrawerProps) {
    const [width, setWidth] = useState<number | null>(null)
    const [height, setHeight] = useState<number | null>(null)

    return (
        <aside
            className={`${styles.drawer} ${item ? 'flex' : 'hidden'} relative min-h-0
                w-full shrink-0 flex-col border-t-2 border-stone-200 bg-white
                md:flex md:border-t-0 md:border-l-2`}
            style={
                {
                    '--drawer-width': width === null ? undefined : `${width}px`,
                    '--drawer-height': height === null ? undefined : `${height}px`,
                } as CSSProperties
            }
        >
            <DragHandle onWidthChange={setWidth} onHeightChange={setHeight} />
            {item ? (
                <>
                    <div
                        className="flex shrink-0 items-center justify-between gap-4
                            border-b-2 border-stone-200 p-4"
                    >
                        <h2 className="text-lg font-semibold wrap-anywhere">{item.name}</h2>
                        <button
                            type="button"
                            onClick={onClear}
                            title="Clear selection"
                            className="shrink-0 cursor-pointer rounded-lg border
                                border-gray-200 p-2"
                        >
                            <img src={xIcon} className="h-5 w-5" />
                        </button>
                    </div>
                    <div key={contentKey} className="min-h-0 flex-1 overflow-y-auto p-4">
                        {markdown?.trim() ? (
                            <div
                                className="prose prose-stone max-w-none wrap-anywhere
                                    prose-headings:font-semibold prose-headings:leading-snug
                                    prose-h1:text-2xl prose-h2:text-xl prose-h2:mb-2 prose-h3:text-lg
                                    prose-li:my-0 [--tw-prose-bullets:var(--color-stone-700)]
                                    prose-a:text-blue-700 prose-pre:overflow-x-auto
                                    prose-table:block prose-table:overflow-x-auto
                                    [&_input[type=checkbox]]:mr-2"
                            >
                                <Markdown
                                    remarkPlugins={[remarkGfm]}
                                    components={{
                                        h1: ({ children, node }) =>
                                            node?.position?.start.line === 1 &&
                                            children === item.name ? null : (
                                                <h1>{children}</h1>
                                            ),
                                    }}
                                >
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
                    <p>Select a node or flow to view its content.</p>
                </div>
            )}
        </aside>
    )
}

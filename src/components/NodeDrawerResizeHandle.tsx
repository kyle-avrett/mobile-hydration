import { useRef } from 'react'

import styles from './NodeDrawerResizeHandle.module.css'

interface NodeDrawerResizeHandleProps {
    onWidthChange: (width: number) => void
    onHeightChange: (height: number) => void
}

export default function NodeDrawerResizeHandle({
    onWidthChange,
    onHeightChange,
}: NodeDrawerResizeHandleProps) {
    const drag = useRef<{
        pointerId: number
        desktop: boolean
        coordinate: number
        size: number
    } | null>(null)

    return (
        <div
            className={styles.resizeHandle}
            onPointerDown={(event) => {
                if (!event.isPrimary || event.button !== 0) return

                event.preventDefault()

                const desktop = window.matchMedia('(min-width: 48rem)').matches
                const bounds = event.currentTarget.parentElement!.getBoundingClientRect()

                drag.current = {
                    pointerId: event.pointerId,
                    desktop,
                    coordinate: desktop ? event.clientX : event.clientY,
                    size: desktop ? bounds.width : bounds.height,
                }

                event.currentTarget.setPointerCapture(event.pointerId)
            }}
            onPointerMove={(event) => {
                if (drag.current?.pointerId !== event.pointerId) return

                const { desktop, coordinate, size } = drag.current
                const position = desktop ? event.clientX : event.clientY
                const nextSize = Math.max(0, size + coordinate - position)

                if (desktop) {
                    onWidthChange(nextSize)
                } else {
                    onHeightChange(nextSize)
                }
            }}
            onPointerUp={(event) => {
                if (drag.current?.pointerId !== event.pointerId) return

                event.currentTarget.releasePointerCapture(event.pointerId)
                drag.current = null
            }}
            onPointerCancel={() => {
                drag.current = null
            }}
            onLostPointerCapture={() => {
                drag.current = null
            }}
        />
    )
}

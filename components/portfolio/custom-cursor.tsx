'use client'

import { useDict } from '@/i18n/provider'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

type Mode = 'default' | 'hover' | 'view'

const SIZES: Record<Mode, number> = { default: 10, hover: 44, view: 96 }

/**
 * Dot that trails the pointer, grows into a ring over links and into a
 * labelled disc over elements marked `data-cursor="view"`.
 * Position lives in motion values, so moving the mouse never re-renders React.
 */
export function CustomCursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<Mode>('default')
  const fallback = useDict().cursor.view
  const [label, setLabel] = useState(fallback)
  const [visible, setVisible] = useState(false)
  const modeRef = useRef<Mode>('default')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springConfig = reduce ? { stiffness: 2000, damping: 100 } : { stiffness: 420, damping: 34, mass: 0.5 }
  const sx = useSpring(x, springConfig)
  const sy = useSpring(y, springConfig)

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)')
    const update = () => setEnabled(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
      const target = event.target as HTMLElement | null
      const view = target?.closest<HTMLElement>('[data-cursor="view"]')
      const next: Mode = view ? 'view' : target?.closest('a, button, [role="tab"], .cursor-hover-target') ? 'hover' : 'default'
      if (next !== modeRef.current) {
        modeRef.current = next
        setMode(next)
        if (view) setLabel(view.dataset.cursorLabel ?? fallback)
      }
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y, fallback])

  if (!enabled) return null
  const size = SIZES[mode]

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[150]"
    >
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          backgroundColor: mode === 'hover' ? 'rgba(230,87,42,0)' : 'rgba(230,87,42,1)',
          borderColor: 'rgba(230,87,42,1)',
        }}
        style={{ borderWidth: 1, borderStyle: 'solid' }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      >
        <AnimatePresence>
          {mode === 'view' && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

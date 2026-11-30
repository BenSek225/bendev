'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

let hasNavigated = false

/**
 * Plays on every client-side navigation (not on the first load, the intro
 * handles that): an orange then black curtain lifts off the new page.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  const [play] = useState(() => hasNavigated)
  useEffect(() => { hasNavigated = true }, [])

  if (reduce || !play) return <>{children}</>

  const ease = [0.76, 0, 0.24, 1] as const
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[120] origin-top bg-accent"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.1 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[121] origin-top bg-primary"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.7, ease }}
      />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}>
        {children}
      </motion.div>
    </>
  )
}

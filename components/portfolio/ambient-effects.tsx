'use client'

import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useRef } from 'react'

export function NoiseOverlay({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 opacity-[0.04] mix-blend-overlay hero-noise ${className}`} />
}

/** Soft glow drifting in the background. Pauses when off screen or with reduced motion. */
export function FloatingOrb({ size, top, left, color = 'var(--color-accent)', duration = 16, delay = 0 }: { size: number; top: string; left: string; color?: string; duration?: number; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const animate = inView && !reduce
  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute rounded-full blur-[40px]"
      style={{ width: size, height: size, top, left, background: color, opacity: 0.35 }}
      animate={animate ? { x: [0, 30, -20, 0], y: [0, -20, 15, 0], opacity: [0.3, 0.5, 0.3, 0.3] } : undefined}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

export function MagneticButton({ children, strength = 0.18, max = 8 }: { children: React.ReactNode; strength?: number; max?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 15 })
  const springY = useSpring(y, { stiffness: 150, damping: 15 })
  function move(event: React.MouseEvent) {
    if (!window.matchMedia('(pointer: fine)').matches || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set(Math.max(-max, Math.min(max, (event.clientX - (r.left + r.width / 2)) * strength)))
    y.set(Math.max(-max, Math.min(max, (event.clientY - (r.top + r.height / 2)) * strength)))
  }
  return <motion.span ref={ref} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }} style={{ x: springX, y: springY }} className="inline-flex">{children}</motion.span>
}

'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Fragment, useRef } from 'react'
import { useIntroReady } from '@/components/portfolio/intro'

const EASE = [0.22, 1, 0.36, 1] as const

type RevealWordsProps = {
  text: string
  className?: string
  wordClassName?: string
  /** `mount`: plays after the intro. `view`: plays when scrolled into view. */
  trigger?: 'mount' | 'view'
  delay?: number
  stagger?: number
  /** Offset of the first word, to chain several RevealWords in one heading. */
  startIndex?: number
}

/** Each word rises from behind a mask, one after the other. */
export function RevealWords({ text, className = '', wordClassName = '', trigger = 'view', delay = 0, stagger = 0.06, startIndex = 0 }: RevealWordsProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const introReady = useIntroReady()
  const reduce = useReducedMotion()
  const play = trigger === 'mount' ? introReady : inView && introReady

  if (reduce) return <span className={className}>{text}</span>

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {i > 0 && ' '}
          <span aria-hidden="true" className="reveal-word-mask">
            <motion.span
              className={`inline-block will-change-transform ${wordClassName}`}
              initial={{ y: '115%', rotate: 4 }}
              animate={play ? { y: '0%', rotate: 0 } : undefined}
              transition={{ delay: delay + (startIndex + i) * stagger, duration: 0.95, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </span>
  )
}

/** Image uncovered by a clip-path wipe, with a slow settle of the scale. */
export function ImageReveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  // the observer watches an unclipped wrapper: a fully clipped element has no visible
  // area, so on some screens it was never reported as in view and stayed hidden
  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full overflow-hidden"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={inView ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ delay, duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.div
          className="h-full w-full"
          initial={{ scale: 1.25 }}
          animate={inView ? { scale: 1 } : undefined}
          transition={{ delay, duration: 1.6, ease: EASE }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}

/** Hand-drawn orange stroke under a word. */
export function DrawUnderline({ play, delay = 0 }: { play: boolean; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.12em] left-0 h-[0.22em] w-full overflow-visible text-accent">
      <motion.path
        d="M3 14 C 60 4, 140 4, 200 10 S 280 16, 297 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={play ? { pathLength: 1 } : undefined}
        transition={{ delay, duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  )
}

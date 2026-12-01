'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'bendev-intro-seen'
const EASE = [0.76, 0, 0.24, 1] as const

const IntroContext = createContext(true)

/** `true` once the intro is out of the way: hero animations wait for it. */
export function useIntroReady() {
  return useContext(IntroContext)
}

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    /* storage unavailable: the intro simply plays again */
  }
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  const [showLoader, setShowLoader] = useState(true)
  const [ready, setReady] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduce || hasSeenIntro()) {
      setShowLoader(false)
      setReady(true)
      return
    }
    const duration = 1400
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 3))))
      if (p < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        markIntroSeen()
        setShowLoader(false)
        // let the curtain start lifting before the hero plays
        window.setTimeout(() => setReady(true), 250)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduce])

  return (
    <IntroContext.Provider value={ready}>
      <AnimatePresence>
        {showLoader && (
          <motion.div
            key="preloader"
            aria-hidden="true"
            className="preloader fixed inset-0 z-[200] flex flex-col justify-between bg-primary p-6 md:p-12"
            exit={{ y: '-100%', transition: { duration: 0.9, ease: EASE } }}
          >
            <div className="flex justify-between font-mono text-label uppercase text-secondary">
              <span>Bienvenu Sekongo</span>
              <span>Portfolio · {new Date().getFullYear()}</span>
            </div>

            <div className="flex items-end justify-between gap-6">
              <div className="flex overflow-hidden font-serif text-[clamp(5rem,18vw,15rem)] leading-[0.9]">
                {'BEN'.split('').map((letter, i) => (
                  <motion.span
                    key={letter}
                    className="inline-block"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {letter}
                  </motion.span>
                ))}
                <motion.span
                  className="inline-block origin-bottom-left text-accent"
                  initial={{ y: '105%', rotate: 12 }}
                  animate={{ y: '0%', rotate: 0 }}
                  transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  /
                </motion.span>
              </div>
              <span className="font-mono text-[clamp(2rem,6vw,4.5rem)] tabular-nums text-text-primary">
                {String(count).padStart(3, '0')}
              </span>
            </div>

            <div className="h-px w-full overflow-hidden bg-white/10">
              <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${count / 100})` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </IntroContext.Provider>
  )
}

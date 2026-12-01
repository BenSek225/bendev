'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return
    const lenis = new Lenis({ lerp: 0.1, duration: 1.2 })
    lenisRef.current = lenis
    let frame = 0
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(frame); lenis.destroy(); lenisRef.current = null }
  }, [])

  // a new page always starts at the top, without a smooth scroll back up
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) { lenisRef.current?.scrollTo(0, { immediate: true }); return }
    // links like /contact#formulaire: wait for the page transition, then glide to the anchor
    const timer = window.setTimeout(() => {
      const target = document.querySelector(hash)
      if (!target) return
      if (lenisRef.current) lenisRef.current.scrollTo(target as HTMLElement, { offset: -100 })
      else target.scrollIntoView()
    }, 600)
    return () => window.clearTimeout(timer)
  }, [pathname])

  // the mobile menu sets this attribute to freeze the page behind it
  useEffect(() => {
    const html = document.documentElement
    const observer = new MutationObserver(() => {
      if (html.dataset.menuOpen === 'true') lenisRef.current?.stop()
      else lenisRef.current?.start()
    })
    observer.observe(html, { attributes: true, attributeFilter: ['data-menu-open'] })
    return () => observer.disconnect()
  }, [])

  return <>{children}</>
}

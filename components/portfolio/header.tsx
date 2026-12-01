'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from '@/i18n/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion'
import { stripLocale } from '@/i18n/config'
import { useDict } from '@/i18n/provider'
import { LanguageSwitch } from '@/components/portfolio/language-switch'

const EASE = [0.76, 0, 0.24, 1] as const

export function Header() {
  const pathname = stripLocale(usePathname() || '/')
  const t = useDict().nav
  const navLinks = t.links
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  // hide on the way down, come back as soon as the visitor scrolls up
  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(current > 80)
    setHidden(current > 240 && current > previous + 2)
    if (current < previous - 2) setHidden(false)
  })

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    const html = document.documentElement
    html.dataset.menuOpen = String(open)
    html.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href))

  return <>
    <motion.header
      animate={{ y: hidden && !open ? '-100%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 h-[88px] transition-colors duration-300 ${scrolled && !open ? 'border-b border-white/10 bg-primary/80 backdrop-blur-md' : 'bg-transparent'}`}
    >
      <div className="container-portfolio flex h-full items-center justify-between">
        <Link href="/" aria-label={t.home} className="group relative z-10 font-serif text-2xl">
          BEN<span className="inline-block text-accent transition-transform duration-500 group-hover:rotate-[20deg]">/</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label={t.main}>
          {navLinks.map(link => {
            const active = isActive(link.href)
            return (
              <Link key={link.href} href={link.href} className={`nav-link relative font-mono text-nav uppercase transition-colors hover:text-text-primary ${active ? 'text-accent' : 'text-secondary'}`}>
                <span className="nav-link-inner" data-text={link.label}><span>{link.label}</span></span>
                {active && <motion.span layoutId="active-nav" className="absolute -bottom-3 left-0 h-px w-full bg-accent" />}
              </Link>
            )
          })}
        </nav>
        <div className="relative z-10 flex items-center gap-4 lg:gap-6">
        <LanguageSwitch />
        <Link href="/contact#formulaire" className="group hidden items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-nav uppercase text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_30px_rgba(230,87,42,0.35)] lg:inline-flex">
          {t.cta}
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:rotate-45">↗</span>
        </Link>
        <button aria-label={open ? t.closeMenu : t.openMenu} aria-expanded={open} onClick={() => setOpen(!open)} className="relative z-10 grid size-11 place-items-center rounded-full border border-white/20 lg:hidden">
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        </div>
      </div>
    </motion.header>
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="fixed inset-0 z-40 flex flex-col justify-center bg-primary px-8 lg:hidden"
        >
          <nav className="flex flex-col gap-5" aria-label={t.mobile}>
            {navLinks.map((link, i) => (
              <div key={link.href} className="overflow-hidden">
                <motion.div initial={{ y: '110%' }} animate={{ y: '0%', transition: { delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] } }} exit={{ y: '110%', transition: { duration: 0.3 } }}>
                  <Link href={link.href} className={`flex items-baseline gap-4 font-serif text-5xl transition-colors ${isActive(link.href) ? 'text-accent' : 'text-white/90 hover:text-accent'}`}>
                    <span className="font-mono text-label text-secondary">0{i + 1}</span>{link.label}
                  </Link>
                </motion.div>
              </div>
            ))}
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.65 } }} exit={{ opacity: 0 }} className="mt-12">
            <Link href="/contact#formulaire" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-4 font-mono text-nav uppercase text-primary">{t.mobileCta} ↗</Link>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.7 } }} exit={{ opacity: 0 }} className="absolute bottom-10 left-8 font-mono text-label uppercase text-secondary">{t.location}</motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  </>
}

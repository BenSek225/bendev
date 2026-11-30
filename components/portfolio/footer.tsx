'use client'

import Link from '@/i18n/link'
import { cvLinks, siteContact } from '@/data/site'
import { useDict } from '@/i18n/provider'
import { LanguageSwitch } from '@/components/portfolio/language-switch'

export function Footer() {
  const t = useDict().footer
  const links = [
    { label: 'LinkedIn', href: siteContact.linkedin },
    { label: 'GitHub', href: siteContact.github },
    { label: 'WhatsApp', href: siteContact.whatsapp },
    { label: t.cvFr, href: cvLinks.fr },
    { label: t.cvEn, href: cvLinks.en },
  ]
  return (
    <footer className="border-t border-white/10 bg-primary">
      <div className="container-portfolio flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href="/" className="font-serif text-2xl">BEN<span className="text-accent">/</span></Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary">{t.tagline}</p>
          <a href={`mailto:${siteContact.email}`} className="link-underline mt-4 inline-block font-mono text-nav text-text-primary hover:text-accent">{siteContact.email}</a>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {links.map((link) => (
            <li key={link.label}><a href={link.href} target="_blank" rel="noreferrer" className="nav-link font-mono text-label uppercase text-secondary hover:text-text-primary"><span className="nav-link-inner" data-text={link.label}><span>{link.label}</span></span></a></li>
          ))}
        </ul>
      </div>
      <div className="container-portfolio flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">
        <p className="font-mono text-label uppercase text-tertiary">© {new Date().getFullYear()} Bendev. {t.rights}</p>
        <div className="flex items-center gap-6">
          <LanguageSwitch />
          <Link href="/mentions-legales" className="font-mono text-label uppercase text-secondary transition-colors hover:text-accent">{t.legal}</Link>
        </div>
      </div>
    </footer>
  )
}

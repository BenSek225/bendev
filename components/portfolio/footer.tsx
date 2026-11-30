import Link from 'next/link'
import { cvLinks, siteContact } from '@/data/site'

const links = [
  { label: 'LinkedIn', href: siteContact.linkedin },
  { label: 'GitHub', href: siteContact.github },
  { label: 'WhatsApp', href: siteContact.whatsapp },
  { label: 'CV FR', href: cvLinks.fr },
  { label: 'CV EN', href: cvLinks.en },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-primary">
      <div className="container-portfolio flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href="/" className="font-serif text-2xl">BEN<span className="text-accent">/</span></Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary">Développeur web & mobile full-stack, basé à Abidjan. Disponible pour de nouveaux projets.</p>
          <a href={`mailto:${siteContact.email}`} className="link-underline mt-4 inline-block font-mono text-nav text-text-primary hover:text-accent">{siteContact.email}</a>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {links.map((link) => (
            <li key={link.label}><a href={link.href} target="_blank" rel="noreferrer" className="nav-link font-mono text-label uppercase text-secondary hover:text-text-primary"><span className="nav-link-inner" data-text={link.label}><span>{link.label}</span></span></a></li>
          ))}
        </ul>
      </div>
      <div className="container-portfolio flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">
        <p className="font-mono text-label uppercase text-tertiary">© {new Date().getFullYear()} Bendev. Tous droits réservés.</p>
        <Link href="/mentions-legales" className="font-mono text-label uppercase text-secondary transition-colors hover:text-accent">Mentions légales</Link>
      </div>
    </footer>
  )
}

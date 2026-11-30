'use client'

import { RevealWords } from '@/components/portfolio/reveal'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AtSign, GitBranch, Mail, MapPin, MessageCircle, Plus, ArrowUpRight } from 'lucide-react'
import { Footer } from '@/components/portfolio/footer'
import { SectionLabel } from '@/components/portfolio/primitives'
import { ContactForm } from '@/components/portfolio/contact-form'
import { fadeUp, staggerContainer, staggerItem } from '@/lib/motion'
import { siteContact } from '@/data/site'
import { useDict } from '@/i18n/provider'

export function ContactPage() {
  const t = useDict()
  const c = t.contact
  const [open, setOpen] = useState<number | null>(0)
  const whatsappHref = `${siteContact.whatsapp}?text=${encodeURIComponent(t.whatsapp.prefill)}`
  const contacts = [
    { icon: Mail, label: c.channels.email, value: siteContact.email, href: `mailto:${siteContact.email}` },
    { icon: AtSign, label: c.channels.linkedin, value: 'Bienvenu Y. Sekongo', href: siteContact.linkedin },
    { icon: GitBranch, label: c.channels.github, value: 'BenSek225', href: siteContact.github },
    { icon: MessageCircle, label: c.channels.whatsapp, value: siteContact.phone, href: whatsappHref },
  ]

  return (
    <main className="min-h-screen bg-primary text-foreground">
      <header className="container-portfolio flex min-h-[65vh] flex-col justify-end gap-6 py-24 md:min-h-[70vh] md:gap-8 md:py-32">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <SectionLabel index="01">{c.label}</SectionLabel>
          <h1 className="mt-6 max-w-4xl font-serif text-hero-sm leading-[1.05] text-balance md:mt-8 md:text-hero-md lg:text-hero"><RevealWords trigger="mount" delay={0.3} text={c.title[0]} /> <span className="text-accent"><RevealWords trigger="mount" delay={0.3} startIndex={c.title[0].split(' ').length} text={c.title[1]} /></span></h1>
          <p className="mt-6 max-w-xl text-body-lg leading-relaxed text-secondary md:mt-8">{c.intro}</p>
        </motion.div>
      </header>

      <section id="formulaire" className="container-portfolio grid gap-14 border-t border-white/10 py-16 md:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <SectionLabel index="02">{c.formLabel}</SectionLabel>
          <h2 className="mt-6 font-serif text-h2-sm text-balance md:text-h2">{c.formTitle[0]} <em className="text-accent">{c.formTitle[1]}</em></h2>
          <p className="mt-6 max-w-sm leading-relaxed text-secondary">{c.formIntro}</p>
          <ul className="mt-10 flex flex-col gap-4 font-mono text-label uppercase text-secondary">
            {c.bullets.map((bullet) => <li key={bullet} className="flex items-center gap-3"><span className="size-1.5 rounded-full bg-accent" />{bullet}</li>)}
          </ul>
        </div>
        <ContactForm />
      </section>

      <section className="border-y border-white/10 bg-surface py-12 md:py-16">
        <div className="container-portfolio">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={staggerContainer} className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <motion.a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} variants={staggerItem} className="group relative overflow-hidden bg-elevated p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-accent/10 hover:shadow-[0_14px_36px_rgba(0,0,0,0.28)]">
                <span className="mb-10 grid size-11 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110"><Icon aria-hidden="true" size={20} /></span>
                <div className="flex items-end justify-between gap-4"><div><p className="font-mono text-label uppercase tracking-[0.16em] text-accent">{label}</p><p className="mt-3 break-words text-body-lg text-foreground transition-colors group-hover:text-foreground">{value}</p></div><ArrowUpRight aria-hidden="true" className="text-accent opacity-0 transition-opacity group-hover:opacity-100" size={18} /></div>
              </motion.a>
            ))}
          </motion.div>

          <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3 font-mono text-label uppercase text-accent"><span className="size-2 animate-pulse rounded-full bg-accent" />{c.available}</div>
            <p className="max-w-lg text-body text-secondary">{c.availability}</p>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-accent via-accent to-accent-hover py-16 text-foreground md:py-20">
        <div className="container-portfolio flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div><h2 className="max-w-2xl font-serif text-display-sm leading-[0.98] text-balance text-foreground md:text-display">{c.whatsappTitle}</h2><p className="mt-5 max-w-md text-body-lg text-foreground/80">{c.whatsappText}</p></div>
          <div className="flex flex-col items-start gap-5"><a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-primary px-5 py-4 font-mono text-nav uppercase text-accent transition-transform hover:-translate-y-1"><MessageCircle aria-hidden="true" size={18} />{c.whatsappCta} <ArrowUpRight aria-hidden="true" size={18} /></a><p className="text-label text-primary/65">{c.orMessage} {siteContact.phone}</p></div>
        </div>
      </section>

      <section className="container-portfolio py-16 md:py-20"><SectionLabel index="03">{c.faqLabel}</SectionLabel><div className="mt-10 border-t border-white/10">{c.faqs.map(([question, answer], index) => { const isOpen = open === index; return <div key={question} className="border-b border-white/10"><button type="button" onClick={() => setOpen(isOpen ? null : index)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 py-6 text-left"><span className="font-serif text-heading-sm">{question}</span><Plus aria-hidden="true" className={`shrink-0 text-accent transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} size={22} /></button><AnimatePresence initial={false}>{isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden"><p className="max-w-2xl pb-6 text-body-lg leading-relaxed text-secondary">{answer}</p></motion.div>}</AnimatePresence></div> })}</div></section>

      <section className="border-t border-white/10 bg-surface py-16 md:py-20"><div className="container-portfolio flex flex-col gap-4 md:flex-row md:items-start md:justify-between"><div className="flex items-center gap-3 font-mono text-label uppercase text-accent"><MapPin aria-hidden="true" size={18} />{c.location}</div><p className="max-w-xl text-body-lg text-secondary">{c.locationText}</p></div></section>
      <Footer />
    </main>
  )
}

'use client'

import Link from 'next/link'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2, LayoutDashboard, ShoppingBag, Smartphone } from 'lucide-react'
import { services, type Service } from '@/data/services'
import { SectionLabel } from '@/components/portfolio/primitives'
import { RevealWords } from '@/components/portfolio/reveal'

const icons = { ecommerce: ShoppingBag, mobile: Smartphone, saas: LayoutDashboard, refonte: Code2 } as const

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)
  // a soft orange light follows the pointer across the card
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(230,87,42,0.16), transparent 70%)`
  const Icon = icons[service.id as keyof typeof icons] ?? Code2

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay: (index % 2) * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        mx.set(event.clientX - rect.left)
        my.set(event.clientY - rect.top)
      }}
      onMouseLeave={() => { mx.set(-200); my.set(-200) }}
      className="group relative flex flex-col overflow-hidden border border-white/10 bg-elevated p-7 transition-colors duration-500 hover:border-accent/40 md:p-10"
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <div className="relative flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent transition-transform duration-700 group-hover:rotate-[360deg]">
          <Icon aria-hidden="true" size={24} />
        </span>
        <span className="font-mono text-label text-tertiary">0{index + 1}</span>
      </div>
      <h3 className="relative mt-10 font-serif text-3xl md:text-4xl">{service.title}</h3>
      <p className="relative mt-3 font-serif text-xl italic text-accent">{service.outcome}</p>
      <p className="relative mt-5 max-w-md leading-relaxed text-secondary">{service.description}</p>
      <ul className="relative mb-10 mt-7 flex flex-wrap gap-2">
        {service.deliverables.map((item) => (
          <li key={item} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-secondary">{item}</li>
        ))}
      </ul>
      <div className="relative mt-auto flex items-center justify-between gap-4 border-t border-white/10 pt-6">
        <span className="font-mono text-label uppercase text-tertiary">Exemple</span>
        <Link href={service.example.href} className="group/link inline-flex items-center gap-2 font-mono text-nav uppercase text-text-primary transition-colors hover:text-accent">
          {service.example.label}
          <ArrowUpRight aria-hidden="true" size={16} className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  )
}

export function ServicesSection() {
  return (
    <section id="services" className="section-spacing relative">
      <div className="container-portfolio">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="02">Services</SectionLabel>
            <h2 className="mt-8 max-w-3xl font-serif text-h2-sm text-balance md:text-h2">
              <RevealWords text="Ce que je peux" /> <em className="text-accent"><RevealWords text="construire pour vous." startIndex={3} /></em>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-secondary">De l’idée à la mise en ligne, je m’occupe de tout : design, développement, paiement, hébergement et suivi.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => <ServiceCard key={service.id} service={service} index={index} />)}
        </div>
      </div>
    </section>
  )
}

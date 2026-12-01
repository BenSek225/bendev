'use client'

import { RevealWords } from '@/components/portfolio/reveal'
import Image from 'next/image'
import Link from '@/i18n/link'
import { useDict, useLocale } from '@/i18n/provider'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLink, Badge, CTAButton, SectionLabel } from '@/components/portfolio/primitives'
import { Footer } from '@/components/portfolio/footer'
import { fadeUp, staggerContainer, staggerItem } from '@/lib/motion'
import { getProjectList, type Project } from '@/data/projects'


function ProjectCard({ project, number }: { project: Project; number: string }) {
  const t = useDict()
  return (
    <motion.article layout variants={staggerItem} initial="hidden" animate="visible" exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }} className="group flex flex-col">
      <Link href={`/projects/${project.slug}`} data-cursor="view" data-cursor-label={t.cursor.view} className="relative block aspect-[16/10] overflow-hidden bg-elevated">
        <Image src={project.cover ?? ''} alt={`${t.common.projectPreview} ${project.title}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="img-warm object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/15" />
        <span className="absolute left-4 top-4 font-serif text-3xl text-text-primary">{number}</span>
      </Link>
      <div className="flex flex-1 flex-col gap-4 border-b border-white/10 py-6">
        <div className="flex items-center justify-between gap-4"><Badge>{project.category}</Badge><span className="font-mono text-label uppercase text-secondary">{project.badge}</span></div>
        <h2 className="font-serif text-3xl text-balance">{project.title}</h2>
        <p className="max-w-md leading-relaxed text-secondary">{project.teaser}</p>
        <div className="mt-auto pt-3"><ArrowLink label={t.common.viewProject} href={`/projects/${project.slug}`} /></div>
      </div>
    </motion.article>
  )
}

const filterCategories = [null, 'Web', 'Mobile'] as const

export function ProjectsPage() {
  const t = useDict().projects
  const projectList = getProjectList(useLocale())
  const [activeFilter, setActiveFilter] = useState(0)
  const category = filterCategories[activeFilter]
  const visibleProjects = projectList.filter((project) => !category || project.category === category)

  return (
    <main className="bg-primary text-text-primary">
      <section className="relative overflow-hidden border-b border-white/10 pb-16 pt-32 md:pb-20 md:pt-40 lg:pt-52">
        <div className="hero-noise pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="container-portfolio relative"><SectionLabel index="01">{t.label}</SectionLabel><motion.div variants={fadeUp} initial="hidden" animate="visible"><h1 className="mt-6 max-w-4xl font-serif text-hero-sm leading-[1.08] text-balance md:mt-8 md:text-hero-md lg:text-hero"><RevealWords trigger="mount" delay={0.3} text={t.title[0]} /> <em className="text-accent"><RevealWords trigger="mount" delay={0.3} startIndex={t.title[0].split(' ').length} text={t.title[1]} /></em></h1><p className="mt-6 max-w-xl text-body-lg leading-relaxed text-secondary md:mt-8">{t.intro}</p></motion.div></div>
      </section>
      <section className="section-spacing-sm"><div className="container-portfolio"><div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-6"><p className="font-mono text-label uppercase text-secondary">{t.filterLabel}</p><div role="group" aria-label={t.filterLabel} className="flex flex-wrap gap-2">{t.filters.map((filter, index) => <button key={filter} type="button" aria-pressed={activeFilter === index} onClick={() => setActiveFilter(index)} className={`rounded-full border px-4 py-3 font-mono text-label uppercase transition-colors ${activeFilter === index ? 'border-accent bg-accent text-primary' : 'border-white/15 text-secondary hover:border-accent hover:text-text-primary'}`}>{filter}</button>)}</div></div><motion.div layout variants={staggerContainer} initial="hidden" animate="visible" className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3"><AnimatePresence mode="popLayout">{visibleProjects.map((project) => <ProjectCard key={project.slug} project={project} number={String(projectList.findIndex((p) => p.slug === project.slug) + 1).padStart(2, '0')} />)}</AnimatePresence></motion.div></div></section>
      <section className="relative isolate overflow-hidden border-t border-white/10 py-16 md:py-20"><Image src="/portfolio/contact.webp" alt={t.ctaImageAlt} fill sizes="100vw" className="img-warm absolute inset-0 -z-20 object-cover" /><div className="absolute inset-0 -z-10 bg-primary/80" aria-hidden="true" /><div className="hero-noise pointer-events-none absolute inset-0 -z-10 opacity-20" aria-hidden="true" /><div className="container-portfolio relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between"><h2 className="max-w-2xl font-serif text-h2-sm text-balance md:text-h2">{t.ctaTitle}</h2><CTAButton label={t.ctaButton} href="/contact" /></div></section>
      <Footer />
    </main>
  )
}

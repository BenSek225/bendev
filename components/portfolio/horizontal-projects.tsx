'use client'

import Image from 'next/image'
import Link from '@/i18n/link'
import { useDict } from '@/i18n/provider'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import type { Project } from '@/data/projects'
import { RevealWords } from '@/components/portfolio/reveal'
import { SectionLabel } from '@/components/portfolio/primitives'

const pad = (n: number) => String(n).padStart(2, '0')

function ProjectPanel({ project, index, progress, total }: { project: Project; index: number; progress: MotionValue<number>; total: number }) {
  // each image drifts inside its frame while the track moves
  const t = useDict()
  const center = (index + 1) / (total + 1)
  const imageX = useTransform(progress, [center - 0.5, center + 0.5], ['-8%', '8%'])
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="view"
      data-cursor-label={t.cursor.view}
      className="group relative flex shrink-0 flex-col"
      style={{ width: 'min(56vh, 40vw)' }}
    >
      <div className="relative aspect-square overflow-hidden bg-elevated">
        <motion.div style={{ x: imageX }} className="absolute -inset-x-[10%] inset-y-0">
          <Image
            src={project.cover ?? project.featuredImage ?? ''}
            alt={`${t.common.projectPreview} ${project.title}`}
            fill
            sizes="(min-width: 768px) 34vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60" />
        <span className="outline-number absolute -bottom-6 right-3 font-serif text-[9rem] leading-none">{pad(index + 1)}</span>
      </div>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div className="min-w-0">
          <p className="font-mono text-label uppercase text-text-primary/70">{project.category} · {project.badge}</p>
          <h3 className="mt-3 font-serif text-3xl">{project.title}</h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-primary/70">{project.teaser}</p>
        </div>
        <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-white/25 transition duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-primary">
          <ArrowUpRight aria-hidden="true" size={18} />
        </span>
      </div>
    </Link>
  )
}

/** Desktop: the section pins and the projects slide sideways as you scroll down. */
function HorizontalTrack({ projects }: { projects: Project[] }) {
  const t = useDict()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [current, setCurrent] = useState(1)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 })
  const x = useTransform(smooth, [0, 1], [0, -distance])
  const bar = useTransform(smooth, [0, 1], [0, 1])

  useLayoutEffect(() => {
    const measure = () => {
      if (trackRef.current) setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth))
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (trackRef.current) observer.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => { observer.disconnect(); window.removeEventListener('resize', measure) }
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setCurrent(Math.min(projects.length, Math.floor(value * projects.length) + 1))
  })

  return (
    <section ref={sectionRef} aria-label={t.home.projectsLabel} className="relative hidden bg-primary md:block" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="projects-section sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex w-max items-center gap-[6vw] pl-[8vw] pr-[8vw] will-change-transform">
          <div className="flex w-[min(34vw,460px)] shrink-0 flex-col gap-8">
            <SectionLabel index="03">{t.home.projectsLabel}</SectionLabel>
            <h2 className="font-serif text-h2 text-balance">
              <RevealWords text={t.home.projectsTitle[0]} />{' '}
              <em><RevealWords text={t.home.projectsTitle[1]} startIndex={t.home.projectsTitle[0].split(' ').length} /></em>
            </h2>
            <p className="max-w-sm leading-relaxed text-text-primary/75">{t.home.projectsIntro}</p>
          </div>
          {projects.map((project, index) => (
            <ProjectPanel key={project.slug} project={project} index={index} progress={smooth} total={projects.length} />
          ))}
          <Link href="/projects" data-cursor="view" data-cursor-label={t.cursor.all} className="group flex shrink-0 flex-col items-center justify-center gap-6 px-[4vw]">
            <span className="grid size-44 place-items-center rounded-full border border-white/30 transition duration-700 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-primary">
              <ArrowUpRight aria-hidden="true" size={40} className="transition-transform duration-700 group-hover:rotate-45" />
            </span>
            <span className="font-mono text-nav uppercase">{t.common.viewAllProjects}</span>
          </Link>
        </motion.div>

        <div className="container-portfolio absolute inset-x-0 bottom-10 flex items-center gap-6 font-mono text-label uppercase text-text-primary/80">
          <span className="tabular-nums">{pad(current)} / {pad(projects.length)}</span>
          <div className="h-px flex-1 bg-white/20">
            <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-text-primary" />
          </div>
          <span>{t.common.scroll}</span>
        </div>
      </div>
    </section>
  )
}

/** Mobile and reduced motion: a plain vertical list. */
function StackedProjects({ projects, className = '' }: { projects: Project[]; className?: string }) {
  const t = useDict()
  return (
    <section aria-label={t.home.projectsLabel} className={`projects-section relative overflow-hidden section-spacing-sm ${className}`}>
      <div className="container-portfolio relative z-10">
        <SectionLabel index="03">{t.home.projectsLabel}</SectionLabel>
        <h2 className="mt-8 max-w-3xl font-serif text-h2-sm text-balance">
          <RevealWords text={t.home.projectsTitle[0]} /> <em><RevealWords text={t.home.projectsTitle[1]} startIndex={t.home.projectsTitle[0].split(' ').length} /></em>
        </h2>
        <div className="mt-10 grid gap-12">
          {projects.map((project, index) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="group block">
              <div className="relative aspect-square overflow-hidden">
                <Image src={project.cover ?? project.featuredImage ?? ''} alt={`${t.common.projectPreview} ${project.title}`} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="outline-number absolute -bottom-4 right-3 font-serif text-[7rem] leading-none">{pad(index + 1)}</span>
              </div>
              <p className="mt-5 font-mono text-label uppercase text-text-primary/70">{project.category} · {project.badge}</p>
              <h3 className="mt-3 font-serif text-2xl">{project.title}</h3>
              <p className="mt-2 leading-relaxed text-text-primary/70">{project.teaser}</p>
            </Link>
          ))}
        </div>
        <Link href="/projects" className="mt-12 inline-flex items-center gap-3 rounded-full border border-white/25 px-5 py-3 font-mono text-nav uppercase">
          {t.common.viewAllProjects} <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </section>
  )
}

export function HorizontalProjects({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion()
  if (reduce) return <StackedProjects projects={projects} />
  return (
    <>
      <HorizontalTrack projects={projects} />
      <StackedProjects projects={projects} className="md:hidden" />
    </>
  )
}

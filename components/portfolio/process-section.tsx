'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { processSteps } from '@/data/services'
import { CTAButton, SectionLabel } from '@/components/portfolio/primitives'
import { RevealWords } from '@/components/portfolio/reveal'

function Step({ step, index, total, progress }: { step: (typeof processSteps)[number]; index: number; total: number; progress: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const reduce = useReducedMotion()
  const start = index / total
  // each step lights up as the line reaches it
  const opacity = useTransform(progress, [start - 0.05, start + 0.12], [reduce ? 1 : 0.25, 1])
  const dot = useTransform(progress, [start - 0.02, start + 0.05], ['rgba(85,82,77,1)', 'rgba(230,87,42,1)'])
  return (
    <motion.li style={{ opacity }} className="relative grid gap-3 pb-14 pl-12 last:pb-0 md:grid-cols-[180px_1fr] md:gap-10 md:pl-16">
      <motion.span aria-hidden="true" style={{ backgroundColor: dot }} className="absolute left-[11px] top-1.5 size-[10px] rounded-full ring-4 ring-primary md:left-[19px]" />
      <div>
        <p className="font-mono text-label uppercase text-accent">Étape 0{index + 1}</p>
        <p className="mt-2 font-mono text-label uppercase text-tertiary">{step.duration}</p>
      </div>
      <div>
        <h3 className="font-serif text-3xl md:text-4xl">{step.title}</h3>
        <p className="mt-4 max-w-xl leading-relaxed text-secondary">{step.description}</p>
      </div>
    </motion.li>
  )
}

export function ProcessSection() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])
  return (
    <section id="processus" className="section-spacing border-t border-white/10">
      <div className="container-portfolio grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <SectionLabel index="04">Processus</SectionLabel>
          <h2 className="mt-8 font-serif text-h2-sm text-balance md:text-h2">
            <RevealWords text="Comment on" /> <em className="text-accent"><RevealWords text="travaille ensemble." startIndex={2} /></em>
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-secondary">Un cadre simple et transparent : vous savez toujours où en est votre projet, et rien ne part en production sans votre accord.</p>
          <div className="mt-10"><CTAButton label="Réserver un appel" href="/contact#formulaire" /></div>
        </div>
        <ol ref={ref} className="relative">
          <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-2 w-px bg-white/10 md:left-[23px]" />
          <motion.span aria-hidden="true" style={{ scaleY: line }} className="absolute bottom-0 left-[15px] top-2 w-px origin-top bg-accent md:left-[23px]" />
          {processSteps.map((step, index) => <Step key={step.title} step={step} index={index} total={processSteps.length} progress={scrollYProgress} />)}
        </ol>
      </div>
    </section>
  )
}

'use client'

import { RevealWords } from '@/components/portfolio/reveal'
import { AnimatePresence, motion } from 'framer-motion'
import { Badge, CTAButton, ProgressBar, SectionLabel, StatCounter } from '@/components/portfolio/primitives'
import { Footer } from '@/components/portfolio/footer'
import { fadeUp, staggerContainer, staggerItem } from '@/lib/motion'
import { useState } from 'react'
import { siteStats } from '@/data/site'
import { useDict } from '@/i18n/provider'

const languages = [
  ['HTML/CSS', 90, 'expert'], ['JavaScript', 85, 'advanced'], ['TypeScript', 80, 'advanced'],
  ['SQL', 78, 'advanced'], ['Python', 50, 'beginner'], ['Dart', 45, 'beginner'],
  ['JSON / REST', 86, 'advanced'], ['Responsive Design', 88, 'advanced'],
] as const
const frameworks = ['React', 'Next.js', 'Vue.js', 'Node.js', 'React Native', 'Expo', 'Express.js', 'NestJS', 'Django', 'Tailwind CSS', 'Framer Motion', 'Vite', 'NativeWind']
const certifications = [
  ['Certified Full Stack Developer Curriculum', 'freeCodeCamp', '2024'],
  ['React Developer Certification', 'Meta', '2024'],
  ['A2 English for Developers (Beta)', 'freeCodeCamp', '2024'],
  ['Free Foundational C# with Microsoft', 'Microsoft', '2023'],
  ['Responsive Web Design', 'freeCodeCamp', '2023'],
  ['Front End Development Libraries', 'freeCodeCamp', '2023'],
  ['JavaScript Algorithms and Data Structures', 'freeCodeCamp', '2022'],
  ['Legacy Python for Everybody', 'freeCodeCamp', '2022'],
] as const

export function SkillsPage() {
  const t = useDict().skills
  const [activeTab, setActiveTab] = useState(0)

  return (
    <main className="bg-primary text-text-primary">
      <section className="container-portfolio pb-16 pt-32 md:pb-20 md:pt-40">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
          <motion.div variants={staggerItem}><SectionLabel index="01">{t.label}</SectionLabel></motion.div>
          <h1 className="mt-6 max-w-4xl font-serif text-h2 text-balance md:mt-8 md:text-[64px] md:leading-[1.05]"><RevealWords trigger="mount" delay={0.3} text={t.title[0]} /> <em className="text-accent"><RevealWords trigger="mount" delay={0.3} startIndex={t.title[0].split(' ').length} text={t.title[1]} /></em> <RevealWords trigger="mount" delay={0.3} startIndex={t.title[0].split(' ').length + t.title[1].split(' ').length} text={t.title[2]} /></h1>
          <motion.p variants={staggerItem} className="mt-6 max-w-2xl text-body-lg leading-relaxed text-secondary md:mt-8">{t.intro}</motion.p>
        </motion.div>
      </section>

      <section className="container-portfolio pb-16 md:pb-20">
        <div role="tablist" aria-label={t.tabsLabel} className="flex flex-wrap gap-3 border-b border-white/10 pb-8">
          {t.tabs.map((tab, index) => <button key={tab} type="button" role="tab" id={`skills-tab-${index}`} aria-selected={activeTab === index} aria-controls="skills-panel" onClick={() => setActiveTab(index)} className={`cursor-hover-target rounded-full border px-6 py-2 font-mono text-nav uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent ${activeTab === index ? 'border-accent bg-accent text-text-primary hover:bg-accent-hover hover:text-text-primary' : 'border-white/15 text-secondary hover:text-accent'}`}>{tab}</button>)}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} id="skills-panel" role="tabpanel" aria-labelledby={`skills-tab-${activeTab}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="pt-10">
            {activeTab === 0 && <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="grid gap-x-16 gap-y-8 md:grid-cols-2">{languages.map(([name, percent, level]) => <motion.div key={name} variants={staggerItem}><div className="mb-3 flex justify-between font-mono text-label uppercase"><span>{name}</span><span className="text-secondary">{t.levels[level]}</span></div><ProgressBar percent={percent} label="" /></motion.div>)}</motion.div>}
            {activeTab === 1 && <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-wrap gap-4">{frameworks.map((item) => <motion.div key={item} variants={staggerItem}><Badge>{item}</Badge></motion.div>)}</motion.div>}
            {activeTab === 2 && <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-wrap gap-4">{t.tools.map((item) => <motion.div key={item} variants={staggerItem}><Badge>{item}</Badge></motion.div>)}</motion.div>}
          </motion.div>
        </AnimatePresence>
      </section>

      <section className="border-t border-white/10 bg-elevated">
        <div className="container-portfolio section-spacing"><SectionLabel index="02">{t.certificationsLabel}</SectionLabel><motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{certifications.map(([title, issuer, year]) => <motion.article key={title} variants={staggerItem} className="border-t-2 border-accent bg-primary p-6"><h2 className="font-serif text-xl leading-tight">{title}</h2><div className="mt-8 flex justify-between gap-4 font-mono text-label uppercase text-secondary"><span>{issuer}</span><span>{year}</span></div></motion.article>)}</motion.div></div>
      </section>

      <section className="container-portfolio border-b border-white/10 py-16 md:py-20"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-3">{[[siteStats.projects, t.stats.projects], [siteStats.clients, t.stats.clients], [siteStats.experience, t.stats.years]].map(([target, label], index) => <motion.div key={label} variants={staggerItem} className={`py-5 md:px-10 ${index > 0 ? 'border-t border-white/10 md:border-l md:border-t-0' : ''}`}><StatCounter target={target as number} suffix="+" label={label as string} /></motion.div>)}</motion.div></section>

      <section className="projects-section px-5 py-16 md:py-24"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={fadeUp} className="container-portfolio"><h2 className="max-w-3xl font-serif text-h2 text-text-primary md:text-[64px]">{t.ctaTitle}</h2><p className="mt-6 max-w-xl text-lg leading-relaxed text-text-primary">{t.ctaText}</p><div className="mt-10 flex flex-wrap items-center gap-5"><CTAButton label={t.ctaStart} href="/contact" /><CTAButton label={t.ctaProjects} href="/projects" variant="outline" /></div></motion.div></section>
      <Footer />
    </main>
  )
}

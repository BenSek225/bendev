'use client'

import { RevealWords } from '@/components/portfolio/reveal'
import Image from 'next/image'
import { BookOpen, Cpu, Download, Dumbbell, Feather, Music, Palette, Plane, Puzzle } from 'lucide-react'
import { motion } from 'framer-motion'
import { ArrowLink, Badge, CTAButton, SectionLabel, StatCounter } from '@/components/portfolio/primitives'
import { Footer } from '@/components/portfolio/footer'
import { fadeUp, scaleIn, staggerContainer, staggerItem } from '@/lib/motion'
import { useState, useEffect } from 'react'
import { cvLinks, siteStats } from '@/data/site'
import { useDict } from '@/i18n/provider'
import { format } from '@/i18n/dictionaries'

const interestIcons = [Palette, BookOpen, Dumbbell, Plane, Puzzle, Cpu, Music, Feather] as const

// Images disponibles pour les centres d'intérêt
const bgImages = Array.from({ length: 19 }, (_, i) => `${i + 1}.webp`)

// Composant pour une carte d'intérêt avec image aléatoire rotative
function InterestCard({ icon: Icon, title, description, index }: { icon: any; title: string; description: string; index: number }) {
  const [currentImage, setCurrentImage] = useState('')
  const [nextImage, setNextImage] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Fonction pour obtenir une image aléatoire
  const getRandomImage = () => {
    const randomIndex = Math.floor(Math.random() * bgImages.length)
    return `/portfolio/bg-centre/${bgImages[randomIndex]}`
  }

  // Initialisation de l'image au montage
  useEffect(() => {
    setCurrentImage(getRandomImage())
  }, [])

  // Rotation automatique des images
  useEffect(() => {
    // Délai aléatoire entre 10 et 30 secondes (en millisecondes)
    const getRandomDelay = () => Math.floor(Math.random() * (30000 - 10000 + 1)) + 10000

    const rotateImage = () => {
      const newImage = getRandomImage()
      setNextImage(newImage)
      setIsTransitioning(true)
      
      // Après la transition, mettre à jour l'image courante
      setTimeout(() => {
        setCurrentImage(newImage)
        setIsTransitioning(false)
        setNextImage('')
      }, 1000) // Durée de la transition
    }

    const intervalId = setInterval(rotateImage, getRandomDelay())

    return () => clearInterval(intervalId)
  }, [])

  return (
    <motion.div
      variants={staggerItem}
      className="group relative overflow-hidden border border-white/10 bg-elevated p-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40"
    >
      {/* Image de fond courante */}
      {currentImage && (
        <div 
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ${isTransitioning ? 'opacity-0' : 'opacity-30'}`}
        >
          <Image
            src={currentImage}
            alt=""
            fill
            className="object-cover"
            style={{ filter: 'grayscale(100%)' }}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
      )}

      {/* Image de fond suivante (pour la transition) */}
      {nextImage && isTransitioning && (
        <div className="absolute inset-0 z-0 opacity-30 transition-opacity duration-1000">
          <Image
            src={nextImage}
            alt=""
            fill
            className="object-cover"
            style={{ filter: 'grayscale(100%)' }}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
      )}

      {/* Couche d'assombrissement */}
      <div className="absolute inset-0 z-[1] bg-primary/70" />

      {/* Contenu de la carte */}
      <div className="relative z-10">
        <Icon aria-hidden="true" size={24} className="text-accent" />
        <h3 className="mt-6 font-serif text-xl">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-secondary">{description}</p>
      </div>
    </motion.div>
  )
}

export function AboutPage() {
  const t = useDict().about
  const titleLead = t.title[0].split(' ').length
  return <main className="bg-primary text-text-primary pt-32 md:pt-40">
    <section className="section-spacing-sm container-portfolio">
      <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
        <motion.div variants={fadeUp}><SectionLabel index="01">{t.label}</SectionLabel></motion.div>
        <h1 className="mt-6 max-w-4xl font-serif text-h2 text-balance md:mt-8"><RevealWords trigger="mount" delay={0.3} text={t.title[0]} /> <em className="text-accent"><RevealWords trigger="mount" delay={0.3} startIndex={titleLead} text={t.title[1]} /></em></h1>
        <motion.p variants={staggerItem} className="mt-6 max-w-2xl text-body-lg text-secondary md:mt-8">{t.intro}</motion.p>
      </motion.div>
    </section>

    <section className="container-portfolio grid gap-10 pb-16 md:grid-cols-[minmax(260px,0.8fr)_1.2fr] md:gap-20 md:pb-20">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={scaleIn} className="relative aspect-[4/5] overflow-hidden img-warm"><Image src="/portfolio/portrait.webp" alt={t.portraitAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" /></motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={staggerContainer} className="flex flex-col justify-center gap-6">
        <motion.h2 variants={staggerItem} className="font-serif text-h2-sm">{t.role}</motion.h2>
        <motion.p variants={staggerItem} className="text-secondary">{format(t.p1, { years: siteStats.experience })}</motion.p>
        <motion.p variants={staggerItem} className="text-secondary">{t.p2}</motion.p>
        <motion.p variants={staggerItem}>{t.p3} <em className="font-semibold text-accent">{t.p3Question}</em></motion.p>
        <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-6 pt-3"><CTAButton label={t.contact} href="/contact" /><a href={cvLinks.fr} download target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-nav uppercase text-secondary transition-colors hover:text-accent"><Download aria-hidden="true" size={16} /> {t.cvFr}</a><a href={cvLinks.en} download target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-nav uppercase text-secondary transition-colors hover:text-accent"><Download aria-hidden="true" size={16} /> {t.cvEn}</a></motion.div>
      </motion.div>
    </section>

    <section className="border-y border-white/10 bg-elevated"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="container-portfolio grid md:grid-cols-3">{[[siteStats.projects, t.stats.projects], [siteStats.clients, t.stats.clients], [siteStats.appsInProduction, t.stats.apps]].map(([target, label], i) => <motion.div key={label} variants={staggerItem} className={`py-12 md:px-10 ${i > 0 ? 'border-t border-white/10 md:border-l md:border-t-0' : ''}`}><StatCounter target={target as number} suffix="+" label={label as string} /></motion.div>)}</motion.div></section>

    <section className="container-portfolio section-spacing-sm"><SectionLabel index="02">{t.experienceLabel}</SectionLabel><h2 className="mt-6 max-w-2xl font-serif text-h2 md:mt-8">{t.experienceTitle}</h2><div className="mt-12 flex flex-col gap-10 md:gap-12">{t.experiences.map((experience, index) => <motion.article key={experience.title} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={fadeUp} className="grid gap-7 md:grid-cols-[96px_1fr] md:gap-12"><div className="relative flex md:justify-center"><div className="grid size-8 shrink-0 place-items-center rounded-full bg-accent font-serif text-primary">{index + 1}</div><div className="absolute left-4 top-8 hidden h-[calc(100%+3rem)] border-l border-white/10 md:block" /></div><div className="border-b border-white/10 pb-12"><div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between"><h3 className="font-serif text-h2-sm">{experience.title}</h3><span className="font-mono text-label uppercase text-accent">{experience.period}</span></div><p className="mt-2 text-secondary">{experience.company}</p><ul className="mt-6 flex flex-col gap-3 text-secondary">{experience.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="text-accent">—</span>{bullet}</li>)}</ul><div className="mt-7 flex flex-wrap gap-2">{experience.badges.map((badge) => <Badge key={badge}>{badge}</Badge>)}</div></div></motion.article>)}</div></section>

    <section className="container-portfolio pb-16 md:pb-20"><SectionLabel index="03">{t.educationLabel}</SectionLabel><div className="mt-8 divide-y divide-white/10 border-y border-white/10">{t.education.map(([degree, school]) => <div key={degree} className="flex flex-col gap-2 py-5 md:flex-row md:justify-between"><strong>{degree}</strong><span className="text-secondary">{school}</span></div>)}</div></section>

    <section className="container-portfolio pb-16 md:pb-20">
      <SectionLabel index="04">{t.interestsLabel}</SectionLabel>
      <motion.div 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true }} 
        variants={staggerContainer} 
        className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {t.interests.map(([title, description], index) => (
          <InterestCard 
            key={title} 
            icon={interestIcons[index]} 
            title={title} 
            description={description} 
            index={index}
          />
        ))}
      </motion.div>
    </section>

    <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} className="container-portfolio mb-16 bg-elevated px-6 py-12 text-center md:mb-20 md:px-24 md:py-16"><blockquote className="mx-auto max-w-4xl font-serif text-2xl italic leading-tight md:text-4xl">{t.quote}<footer className="mt-6 font-mono text-label not-italic uppercase text-accent">{t.quoteAuthor}</footer></blockquote><p className="mx-auto mt-8 max-w-2xl text-secondary">{t.quoteNote}</p></motion.section>
    <Footer />
  </main>
}

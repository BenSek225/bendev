'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { ArrowLink, Badge, CTAButton, SectionLabel, StatCounter } from '@/components/portfolio/primitives'
import { Footer } from '@/components/portfolio/footer'
import { staggerContainer, staggerItem, fadeUpDelay, scaleIn } from '@/lib/motion'
import { FloatingOrb, NoiseOverlay } from '@/components/portfolio/ambient-effects'
import { useIntroReady } from '@/components/portfolio/intro'
import { DrawUnderline, ImageReveal, RevealWords } from '@/components/portfolio/reveal'
import { Marquee } from '@/components/portfolio/marquee'
import { HorizontalProjects } from '@/components/portfolio/horizontal-projects'
import { ServicesSection } from '@/components/portfolio/services-section'
import { ProcessSection } from '@/components/portfolio/process-section'
import { featuredProjects } from '@/data/projects'
import { siteContact, siteStats } from '@/data/site'


const expertise = [
  'Développement Web', 
  'Applications Mobiles', 
  'UI / UX Design', 
  'Optimisation & SEO'
]

export default function Page() {
  const ready = useIntroReady()
  const reduce = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90])
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.15])

  return (
    <main id="accueil" className="bg-primary text-text-primary">
      <section ref={heroRef} className="hero-grid relative min-h-screen overflow-hidden pt-24 lg:pt-0">
        <NoiseOverlay />
        <FloatingOrb size={320} top="12%" left="68%" color="var(--color-accent-glow)" duration={18} />
        
        <div className="container-portfolio relative z-10 grid min-h-screen items-center gap-10 lg:grid-cols-[58%_42%] lg:gap-0">
          <motion.div 
            variants={staggerContainer} 
            initial="hidden" 
            animate={ready ? 'visible' : 'hidden'} 
            style={{ y: textY, opacity: textOpacity }}
            className="relative flex flex-col gap-6 py-20 pl-6 md:gap-7 md:py-[89px] md:pl-12 lg:py-24"
          >
            <div className="availability-rail absolute left-0 top-1/2 hidden -translate-y-1/2 md:flex">
              <span className="availability-dot" />
              <span>Disponible pour de nouveaux projets</span>
            </div>
            
            <motion.p variants={staggerItem} className="font-mono text-label uppercase text-secondary">
              Développeur Web &amp; Mobile Fullstack
            </motion.p>
            
            <motion.h1 variants={staggerItem} className="max-w-[760px] font-serif text-[clamp(2.5rem,5.6vw,5rem)] font-medium leading-[1.08] text-balance">
              <RevealWords trigger="mount" text="Je conçois" delay={0.15} />
              <br className="hidden lg:block" />{' '}
              <RevealWords trigger="mount" text="des solutions digitales" delay={0.15} startIndex={2} />
              <br className="hidden lg:block" />{' '}
              <em className="relative inline-block text-accent">
                <RevealWords trigger="mount" text="performantes." delay={0.15} startIndex={5} />
                <DrawUnderline play={ready} delay={0.95} />
              </em>
            </motion.h1>
            
            <motion.p variants={fadeUpDelay(0.1)} className="max-w-[540px] text-base leading-relaxed text-secondary md:text-body-lg">
              Sites e-commerce avec Mobile Money, applications mobiles, outils métier : je prends votre idée et je la livre en production, de la maquette au déploiement.
            </motion.p>
            
            <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-6">
              <CTAButton label="Démarrer un projet" href="/contact#formulaire" />
              <Link href="/projects" className="link-underline font-mono text-nav uppercase text-secondary hover:text-text-primary">Voir mes projets</Link>
            </motion.div>
            
            <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-3">
              {['React', 'Next.js', 'TypeScript', 'React Native', 'PostgreSQL'].map(item => (
                <Badge key={item}>{item}</Badge>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div 
            variants={scaleIn} 
            initial="hidden" 
            animate={ready ? 'visible' : 'hidden'} 
            className="relative mx-auto flex h-[min(64vh,620px)] w-full max-w-[560px] items-center justify-center lg:h-screen lg:max-w-none"
          >
            <motion.div 
              aria-hidden="true" 
              className="hero-halo absolute inset-0" 
              animate={{ opacity: [0.5, 0.7, 0.5] }} 
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} 
            />
            
            <motion.div style={{ y: portraitY }} className="relative z-10 h-full w-full">
              <Image 
                src="/portfolio/portrait.webp" 
                alt="Portrait de Bienvenu Y. Sekongo" 
                width={720} 
                height={900} 
                sizes="(min-width: 1024px) 42vw, 560px"
                className="img-warm h-full w-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)]" 
                priority 
              />
            </motion.div>
            
            <div className="absolute bottom-20 right-0 z-20 bg-elevated/80 p-5 backdrop-blur-sm">
              <p className="font-serif text-xl">Y. Bienvenu Sekongo</p>
              <p className="mt-2 font-mono text-label uppercase text-accent">Développeur full-stack</p>
              <p className="mt-2 font-mono text-label text-secondary">
                Basé à Abidjan,<br />Côte d&apos;Ivoire
              </p>
            </div>
            
            <div className="absolute bottom-5 right-0 z-20 flex items-center gap-3 font-mono text-label uppercase text-secondary">
              <span>Scroll</span>
              <motion.span 
                className="h-px w-6 origin-left bg-secondary" 
                animate={{ scaleX: [1, 1.3, 1] }} 
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} 
              />
            </div>
          </motion.div>
        </div>
      </section>

      <Marquee />

      <section id="a-propos" className="section-spacing-sm bg-primary">
        <div className="container-portfolio">
          <SectionLabel index="01">À propos</SectionLabel>
          
          <motion.div 
            variants={staggerContainer} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: '-100px' }} 
            className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.3fr_1fr] lg:gap-14"
          >
            <motion.div variants={staggerItem}>
              <ImageReveal className="aspect-[4/5] w-full lg:max-w-[340px]">
                <Image 
                  src="/portfolio/contact.webp" 
                  alt="Architecture et silhouette dans un espace sombre" 
                  width={560} 
                  height={700} 
                  sizes="(min-width: 1024px) 340px, 100vw"
                  className="img-bw h-full w-full object-cover" 
                />
              </ImageReveal>
            </motion.div>
            
            <motion.div variants={staggerItem} className="flex flex-col items-start gap-7">            
              <h2 className="font-serif text-h2-sm md:text-h2 text-balance">
                <RevealWords text="Je transforme vos idées en solutions" />{' '}
                <em className="text-accent"><RevealWords text="simples et puissantes." startIndex={6} /></em>
              </h2>
              
              <motion.p variants={fadeUpDelay(0.1)} className="max-w-[440px] leading-relaxed text-secondary">
                Avec une approche design simple et épurée, j&apos;interviens sur des projets web & mobile, de la conception à la mise en production.
              </motion.p>
              
              <ArrowLink label="En savoir plus" href="/about" />
            </motion.div>
            
            <motion.div variants={staggerItem} className="border-l border-white/10 pl-6 lg:pl-12">
              <p className="mb-7 font-mono text-label uppercase text-accent">Chiffres clés</p>
              
              <div className="grid grid-cols-3 gap-4 border-b border-white/10 pb-8">
                <StatCounter target={siteStats.projects} suffix="+" label="Projets réalisés" compact />
                <StatCounter target={siteStats.clients} suffix="+" label="Clients satisfaits" compact />
                <StatCounter target={siteStats.experience} suffix="+" label="Années d'expérience" compact />
              </div>
              
              <div className="pt-8">
                <p className="mb-2 font-mono text-label uppercase text-accent">Expertises</p>
                {expertise.map(item => (
                  <ArrowLink key={item} label={item} href="/skills" />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ServicesSection />

      <div id="projets">
        <HorizontalProjects projects={featuredProjects} />
      </div>

      <ProcessSection />

      <section id="contact" className="contact-section relative overflow-hidden section-spacing-sm">
        <Image 
          src="/portfolio/contact.webp" 
          alt="Couloir architectural éclairé par une lumière orange" 
          fill 
          className="object-cover opacity-25" 
          sizes="100vw" 
        />
        <div className="absolute inset-0 bg-primary/70" />
        
        <div className="container-portfolio relative z-10 grid gap-14 lg:grid-cols-[1.5fr_0.8fr]">
          <div>
            <SectionLabel index="05">Contact</SectionLabel>
            
            <h2 className="mt-10 max-w-2xl font-serif text-h2-sm md:text-h2 text-balance">
              <RevealWords text="Un projet en tête ?" />
              <br />
              <em className="text-accent"><RevealWords text="Discutons-en." startIndex={4} /></em>
            </h2>
            
            <a 
              href={`mailto:${siteContact.email}`} 
              className="link-underline mt-10 inline-block font-serif text-2xl text-text-primary transition-colors hover:text-accent md:text-4xl"
            >
              {siteContact.email}
            </a>
          </div>
          
          <div>
            <p className="font-mono text-label uppercase text-accent">Disponible pour</p>
            <div className="mt-4">
              {['Projets freelance', 'Collaborations', 'Opportunités CDI'].map(item => (
                <ArrowLink key={item} label={item} href="/contact#formulaire" />
              ))}
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}

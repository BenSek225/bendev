import type { Metadata } from 'next'
import { Footer } from '@/components/portfolio/footer'
import { siteContact } from '@/data/site'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales du portfolio bendev.site : éditeur, hébergement, propriété intellectuelle et données personnelles.',
  alternates: { canonical: '/mentions-legales' },
}

const sections = [
  {
    title: 'Éditeur du site',
    body: [
      'Le site bendev.site est édité par Y. Bienvenu Sekongo, développeur logiciel indépendant basé à Abidjan, Côte d’Ivoire.',
      `Contact : ${siteContact.email} · ${siteContact.phone}`,
      'Directeur de la publication : Y. Bienvenu Sekongo.',
    ],
  },
  {
    title: 'Hébergement',
    body: ['Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).'],
  },
  {
    title: 'Propriété intellectuelle',
    body: [
      'Les textes, visuels, logos et le code de ce site sont la propriété de Y. Bienvenu Sekongo, sauf mention contraire.',
      'Les captures d’écran des projets clients restent la propriété de leurs titulaires respectifs. Toute reproduction sans autorisation est interdite.',
    ],
  },
  {
    title: 'Données personnelles',
    body: [
      'Ce site ne dépose pas de cookies publicitaires.',
      'Le formulaire de contact collecte votre nom, votre e-mail et la description de votre projet. Ces informations me sont transmises par e-mail (service Resend) et ne servent qu’à vous répondre. Elles ne sont ni revendues ni utilisées à des fins publicitaires.',
      'Une mesure d’audience anonyme (Vercel Analytics et Speed Insights) est utilisée pour améliorer le site. Elle n’utilise pas de cookies et ne permet pas de vous identifier.',
      `Si vous me contactez par e-mail ou WhatsApp, vos informations servent uniquement à répondre à votre demande. Vous pouvez demander leur suppression à ${siteContact.email}.`,
    ],
  },
]

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen bg-primary pt-32 text-text-primary">
      <section className="container-portfolio section-spacing">
        <p className="font-mono text-label uppercase text-accent">Informations</p>
        <h1 className="mt-8 font-serif text-hero-sm text-balance md:text-h1">Mentions légales</h1>
        <div className="mt-12 flex max-w-3xl flex-col divide-y divide-white/10 border-y border-white/10">
          {sections.map((section) => (
            <section key={section.title} className="py-8">
              <h2 className="font-serif text-heading-sm">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-relaxed text-secondary">{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
        <p className="mt-8 font-mono text-label uppercase text-tertiary">Dernière mise à jour : novembre 2026</p>
      </section>
      <Footer />
    </main>
  )
}

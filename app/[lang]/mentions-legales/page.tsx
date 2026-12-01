import type { Metadata } from 'next'
import { Footer } from '@/components/portfolio/footer'
import { siteContact } from '@/data/site'
import { isLocale, type Locale } from '@/i18n/config'
import { dictionaries, format } from '@/i18n/dictionaries'
import { pageMetadata } from '@/lib/seo'

type Params = Promise<{ lang: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params
  const locale: Locale = isLocale(lang) ? lang : 'fr'
  const t = dictionaries[locale].meta.legal
  return pageMetadata({ locale, path: '/mentions-legales', title: t.title, description: t.description })
}

export default async function MentionsLegalesPage({ params }: { params: Params }) {
  const { lang } = await params
  const t = dictionaries[isLocale(lang) ? lang : 'fr'].legal
  const values = { email: siteContact.email, phone: siteContact.phone }
  return (
    <main className="min-h-screen bg-primary pt-32 text-text-primary">
      <section className="container-portfolio section-spacing">
        <p className="font-mono text-label uppercase text-accent">{t.label}</p>
        <h1 className="mt-8 font-serif text-hero-sm text-balance md:text-h1">{t.title}</h1>
        <div className="mt-12 flex max-w-3xl flex-col divide-y divide-white/10 border-y border-white/10">
          {t.sections.map((section) => (
            <section key={section.title} className="py-8">
              <h2 className="font-serif text-heading-sm">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-relaxed text-secondary">{format(paragraph, values)}</p>
              ))}
            </section>
          ))}
        </div>
        <p className="mt-8 font-mono text-label uppercase text-tertiary">{t.updated}</p>
      </section>
      <Footer />
    </main>
  )
}

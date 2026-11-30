import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import { notFound } from 'next/navigation'
import '../globals.css'
import { SmoothScrollProvider } from '@/components/portfolio/smooth-scroll-provider'
import { CustomCursor } from '@/components/portfolio/custom-cursor'
import { Header } from '@/components/portfolio/header'
import { SiteAtmosphere } from '@/components/portfolio/site-atmosphere'
import { IntroProvider } from '@/components/portfolio/intro'
import { ScrollProgress } from '@/components/portfolio/scroll-progress'
import { WhatsAppButton } from '@/components/portfolio/whatsapp-button'
import { isLocale, locales, localizePath, type Locale } from '@/i18n/config'
import { dictionaries } from '@/i18n/dictionaries'
import { LocaleProvider } from '@/i18n/provider'
import { siteContact } from '@/data/site'
import { pageMetadata, siteUrl } from '@/lib/seo'

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'], display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const locale: Locale = isLocale(lang) ? lang : 'fr'
  const t = dictionaries[locale].meta
  return {
    ...pageMetadata({ locale, path: '/', title: t.siteTitle, description: t.siteDescription }),
    metadataBase: new URL(siteUrl),
    title: { default: t.siteTitle, template: '%s — BenDev' },
    applicationName: 'BenDev',
    authors: [{ name: 'Y. Bienvenu Sekongo', url: siteUrl }],
    creator: 'Y. Bienvenu Sekongo',
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  }
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0A0A0A',
}

function structuredData(locale: Locale) {
  const t = dictionaries[locale]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Y. Bienvenu Sekongo',
        alternateName: 'Bienvenu Sekongo',
        url: `${siteUrl}${localizePath('/', locale)}`,
        image: `${siteUrl}/portfolio/portrait.webp`,
        jobTitle: t.home.eyebrow,
        description: t.meta.siteDescription,
        knowsAbout: ['React', 'Next.js', 'React Native', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL', 'E-commerce', 'Mobile Money', 'UI/UX'],
        knowsLanguage: ['fr', 'en'],
        address: { '@type': 'PostalAddress', addressLocality: 'Abidjan', addressCountry: 'CI' },
        email: `mailto:${siteContact.email}`,
        telephone: '+225-07-10-50-40-07',
        sameAs: [siteContact.github, siteContact.linkedin],
        alumniOf: { '@type': 'EducationalOrganization', name: 'IMAT Abidjan' },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'BenDev',
        inLanguage: locale,
        publisher: { '@id': `${siteUrl}/#person` },
      },
    ],
  }
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return (
    <html lang={lang} className="bg-primary">
      <body className={`${fraunces.variable} ${inter.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)) }} />
        <LocaleProvider locale={lang}>
          <IntroProvider>
            <SmoothScrollProvider>
              <ScrollProgress />
              <Header />
              <SiteAtmosphere />
              {children}
              <WhatsAppButton />
            </SmoothScrollProvider>
          </IntroProvider>
          <CustomCursor />
        </LocaleProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}

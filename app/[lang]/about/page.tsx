import type { Metadata } from 'next'
import { AboutPage } from '@/components/pages/about-page'
import { isLocale } from '@/i18n/config'
import { dictionaries } from '@/i18n/dictionaries'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const locale = isLocale(lang) ? lang : 'fr'
  const t = dictionaries[locale].meta.about
  return pageMetadata({ locale, path: '/about', title: t.title, description: t.description })
}

export default function Page() {
  return <AboutPage />
}

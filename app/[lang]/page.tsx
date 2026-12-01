import type { Metadata } from 'next'
import { HomePage } from '@/components/pages/home-page'
import { isLocale } from '@/i18n/config'
import { dictionaries } from '@/i18n/dictionaries'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const locale = isLocale(lang) ? lang : 'fr'
  const t = dictionaries[locale].meta.home
  return pageMetadata({ locale, path: '/', title: t.title, description: t.description, absoluteTitle: true })
}

export default function Page() {
  return <HomePage />
}

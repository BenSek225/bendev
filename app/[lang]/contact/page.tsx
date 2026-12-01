import type { Metadata } from 'next'
import { ContactPage } from '@/components/pages/contact-page'
import { isLocale } from '@/i18n/config'
import { dictionaries } from '@/i18n/dictionaries'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const locale = isLocale(lang) ? lang : 'fr'
  const t = dictionaries[locale].meta.contact
  return pageMetadata({ locale, path: '/contact', title: t.title, description: t.description })
}

export default function Page() {
  return <ContactPage />
}

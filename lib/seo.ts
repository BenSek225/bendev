import type { Metadata } from 'next'
import { localizePath, ogLocale, type Locale } from '@/i18n/config'
import { dictionaries } from '@/i18n/dictionaries'

export const siteUrl = 'https://bendev.site'

/** Liens hreflang fr / en / x-default pour un chemin donné (sans préfixe de langue). */
export function alternatesFor(path: string, locale: Locale): Metadata['alternates'] {
  return {
    canonical: localizePath(path, locale),
    languages: {
      fr: localizePath(path, 'fr'),
      en: localizePath(path, 'en'),
      'x-default': localizePath(path, 'fr'),
    },
  }
}

/** Métadonnées complètes d’une page : titre, description, canonical, hreflang, Open Graph. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
  image,
}: {
  locale: Locale
  path: string
  title: string
  description: string
  absoluteTitle?: boolean
  image?: { url: string; alt: string }
}): Metadata {
  const t = dictionaries[locale]
  const ogImage = image ?? { url: `/og-${locale}.jpg`, alt: t.meta.siteTitle }
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternatesFor(path, locale),
    openGraph: {
      type: 'website',
      locale: ogLocale[locale],
      alternateLocale: ogLocale[locale === 'fr' ? 'en' : 'fr'],
      url: localizePath(path, locale),
      siteName: 'BenDev',
      title,
      description,
      images: [{ url: ogImage.url, width: 1200, height: 630, alt: ogImage.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  }
}

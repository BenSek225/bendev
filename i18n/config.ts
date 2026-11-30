export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export function isLocale(value: string | undefined): value is Locale {
  return value === 'fr' || value === 'en'
}

/** Chemins qui ne sont pas des pages (fichiers, API) : jamais préfixés. */
const STATIC_PREFIXES = ['/portfolio/', '/mon_cv/', '/api/', '/_next/']

/** `/about` → `/about` (fr) ou `/en/about` (en). Garde le #hash et le ?query. */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith('/') || STATIC_PREFIXES.some((prefix) => path.startsWith(prefix))) return path
  const clean = stripLocale(path)
  if (locale === defaultLocale) return clean
  return clean === '/' ? '/en' : clean.startsWith('/#') || clean.startsWith('/?') ? `/en${clean.slice(1)}` : `/en${clean}`
}

/** `/en/about` → `/about`, `/en` → `/`. */
export function stripLocale(path: string): string {
  const match = path.match(/^\/(en|fr)(?=\/|$|#|\?)(.*)$/)
  if (!match) return path || '/'
  const rest = match[2]
  return rest === '' ? '/' : rest.startsWith('/') ? rest : `/${rest}`
}

export function localeFromPath(path: string): Locale {
  return /^\/en(\/|$)/.test(path) ? 'en' : 'fr'
}

export const ogLocale: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US' }

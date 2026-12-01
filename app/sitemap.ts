import type { MetadataRoute } from 'next'
import { getAllProjectSlugs } from '@/data/projects'
import { localizePath, locales } from '@/i18n/config'
import { siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['/', '/about', '/skills', '/projects', '/contact', '/mentions-legales']
  const projectRoutes = getAllProjectSlugs().map((slug) => `/projects/${slug}`)
  const lastModified = new Date()

  return [...staticRoutes, ...projectRoutes].flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}${localizePath(path, locale)}`,
      lastModified,
      changeFrequency: path === '/' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '/' ? 1 : path === '/mentions-legales' ? 0.3 : path.startsWith('/projects/') ? 0.7 : 0.8,
      alternates: {
        languages: {
          fr: `${siteUrl}${localizePath(path, 'fr')}`,
          en: `${siteUrl}${localizePath(path, 'en')}`,
          'x-default': `${siteUrl}${localizePath(path, 'fr')}`,
        },
      },
    })),
  )
}

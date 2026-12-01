import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllProjectSlugs, getProject } from '@/data/projects'
import { ProjectDetailClient } from '@/components/portfolio/project-detail-client'
import { isLocale, locales, localizePath, type Locale } from '@/i18n/config'
import { dictionaries } from '@/i18n/dictionaries'
import { pageMetadata, siteUrl } from '@/lib/seo'

type Params = Promise<{ lang: string; slug: string }>

export function generateStaticParams() {
  return locales.flatMap((lang) => getAllProjectSlugs().map((slug) => ({ lang, slug })))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params
  const locale: Locale = isLocale(lang) ? lang : 'fr'
  const project = getProject(slug, locale)
  if (!project) return { title: dictionaries[locale].meta.notFound.title }
  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: project.title,
    description: project.shortDescription,
    image: project.cover ? { url: project.cover, alt: project.title } : undefined,
  })
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { lang, slug } = await params
  const locale: Locale = isLocale(lang) ? lang : 'fr'
  const project = getProject(slug, locale)
  if (!project) notFound()
  const t = dictionaries[locale]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.title,
    description: project.shortDescription,
    url: `${siteUrl}${localizePath(`/projects/${slug}`, locale)}`,
    image: project.cover ? `${siteUrl}${project.cover}` : undefined,
    inLanguage: locale,
    dateCreated: project.year.slice(0, 4),
    keywords: project.technologies.slice(0, 8).join(', '),
    creator: { '@id': `${siteUrl}/#person` },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.nav.home, item: `${siteUrl}${localizePath('/', locale)}` },
        { '@type': 'ListItem', position: 2, name: t.meta.projects.title, item: `${siteUrl}${localizePath('/projects', locale)}` },
        { '@type': 'ListItem', position: 3, name: project.title },
      ],
    },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProjectDetailClient project={project} />
    </>
  )
}

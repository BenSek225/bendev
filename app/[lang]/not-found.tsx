'use client'

import { ArrowLeft } from 'lucide-react'
import Link from '@/i18n/link'
import { useDict } from '@/i18n/provider'

export default function NotFound() {
  const t = useDict().notFound
  return (
    <main className="flex min-h-screen items-center justify-center bg-primary text-text-primary">
      <title>{`${t.title} — BenDev`}</title>
      <meta name="robots" content="noindex" />
      <div className="container-portfolio text-center">
        <p className="font-serif text-[120px] font-bold leading-none text-accent md:text-[200px]">404</p>
        <h1 className="mt-8 font-serif text-h2-sm md:text-h2">{t.title}</h1>
        <p className="mx-auto mt-6 max-w-lg text-body-lg text-secondary">{t.text}</p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 font-mono text-nav uppercase transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-primary"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          {t.back}
        </Link>
      </div>
    </main>
  )
}

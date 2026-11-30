'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import { locales, localizePath, stripLocale } from '@/i18n/config'
import { useDict, useLocale } from '@/i18n/provider'

/** FR / EN : ouvre la même page dans l’autre langue. */
export function LanguageSwitch({ className = '', onSwitch }: { className?: string; onSwitch?: () => void }) {
  const locale = useLocale()
  const t = useDict()
  const pathname = usePathname() || '/'
  const base = stripLocale(pathname)

  return (
    <div role="group" aria-label={t.footer.language} className={`inline-flex items-center gap-1 font-mono text-label uppercase ${className}`}>
      {locales.map((code, index) => {
        const active = code === locale
        return (
          <span key={code} className="inline-flex items-center gap-1">
            {index > 0 && <span aria-hidden="true" className="text-tertiary">/</span>}
            {active ? (
              <span aria-current="true" className="px-1 py-1 text-accent">{code}</span>
            ) : (
              <NextLink
                href={localizePath(base, code)}
                hrefLang={code}
                lang={code}
                onClick={onSwitch}
                aria-label={t.nav.switchTo}
                title={t.nav.switchTo}
                className="px-1 py-1 text-secondary transition-colors hover:text-text-primary"
              >
                {code}
              </NextLink>
            )}
          </span>
        )
      })}
    </div>
  )
}

'use client'

import NextLink from 'next/link'
import { forwardRef } from 'react'
import { localizePath } from '@/i18n/config'
import { useLocale } from '@/i18n/provider'

type Props = React.ComponentProps<typeof NextLink>

/** `next/link` qui ajoute automatiquement /en devant les liens internes en anglais. */
const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, ...props }, ref) {
  const locale = useLocale()
  const target = typeof href === 'string' ? localizePath(href, locale) : href
  return <NextLink ref={ref} href={target} {...props} />
})

export default Link

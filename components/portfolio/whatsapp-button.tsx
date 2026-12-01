'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { siteContact } from '@/data/site'
import { stripLocale } from '@/i18n/config'
import { useDict } from '@/i18n/provider'

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}

/** Appears once the visitor scrolls past the first screen. */
export function WhatsAppButton() {
  const pathname = usePathname()
  const t = useDict().whatsapp
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 500))
  const show = visible && stripLocale(pathname || '/') !== '/contact'

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={`${siteContact.whatsapp}?text=${encodeURIComponent(t.prefill)}`}
          target="_blank"
          rel="noreferrer"
          aria-label={t.aria}
          initial={{ scale: 0, opacity: 0, rotate: -45 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="group fixed bottom-5 right-5 z-[90] flex items-center gap-3 rounded-full bg-accent p-4 text-primary shadow-[0_12px_40px_rgba(230,87,42,0.4)] md:bottom-8 md:right-8"
        >
          <span aria-hidden="true" className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent opacity-30 [animation-duration:2.4s]" />
          <WhatsAppIcon />
          <span className="hidden max-w-0 overflow-hidden whitespace-nowrap font-mono text-label uppercase transition-all duration-500 group-hover:max-w-[160px] md:inline">{t.label}</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}

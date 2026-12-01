import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BenDev — Y. Bienvenu Sekongo, développeur web & mobile',
    short_name: 'BenDev',
    description: 'Développeur web et mobile full-stack basé à Abidjan. Sites e-commerce avec Mobile Money, applications mobiles et outils métier.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#0A0A0A',
    orientation: 'portrait-primary',
    lang: 'fr',
    dir: 'ltr',
    categories: ['business', 'productivity', 'portfolio'],
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  }
}

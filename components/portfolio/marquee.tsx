const defaultItems = ['React', 'Next.js', 'TypeScript', 'React Native', 'Expo', 'Node.js', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion', 'Mobile Money', 'Vercel']

/** Infinite ticker. Pure CSS so it costs nothing on the main thread. */
export function Marquee({ items = defaultItems, speed = 40 }: { items?: string[]; speed?: number }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="marquee-row flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10 font-serif text-3xl italic text-text-primary/85 md:gap-16 md:text-5xl">
          {item}
          <span className="text-xl not-italic text-accent md:text-2xl">✦</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee group relative flex overflow-hidden border-y border-white/10 py-7 md:py-9" style={{ '--marquee-duration': `${speed}s` } as React.CSSProperties}>
      <p className="sr-only">Technologies : {items.join(', ')}</p>
      {row(true)}
      {row(true)}
    </div>
  )
}

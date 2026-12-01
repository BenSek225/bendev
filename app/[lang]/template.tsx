import { PageTransition } from '@/components/portfolio/page-transition'

export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>
}

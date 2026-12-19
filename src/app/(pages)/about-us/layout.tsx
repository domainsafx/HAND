import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'About HAND',
  description: 'Learn about HAND (Human Action for Need and Development), its stated mission, vision, approach, and program areas.',
  path: '/about-us',
})

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children
}

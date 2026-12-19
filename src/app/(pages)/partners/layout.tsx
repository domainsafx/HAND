import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Partnerships',
  description: 'Contact HAND to discuss possible collaboration around livelihood, education, rural development, and climate-related activities.',
  path: '/partners',
})

export default function PartnersLayout({ children }: { children: ReactNode }) {
  return children
}

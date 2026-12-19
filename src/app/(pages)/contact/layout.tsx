import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Contact HAND',
  description: 'Contact HAND in Hyderabad to ask about its livelihood, education, climate, volunteer, or partnership activities.',
  path: '/contact',
})

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children
}

import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Support HAND',
  description: 'Contact HAND to ask about current contribution options and supporting documents.',
  path: '/donate',
})

export default function DonateLayout({ children }: { children: ReactNode }) {
  return children
}

import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Website Terms of Use',
  description: 'Read the terms for using the HAND NGO website and its contact and volunteer forms.',
  path: '/terms-of-service',
})

export default function TermsLayout({ children }: { children: ReactNode }) {
  return children
}

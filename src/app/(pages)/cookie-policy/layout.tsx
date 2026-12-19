import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Cookie Policy',
  description: 'Read how Google AdSense advertising cookies and similar technologies may be used on the HAND website.',
  path: '/cookie-policy',
})

export default function CookiePolicyLayout({ children }: { children: ReactNode }) {
  return children
}

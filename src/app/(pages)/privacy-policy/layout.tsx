import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Privacy Policy',
  description: 'Learn what information HAND contact and volunteer forms collect and how the site uses Google AdSense advertising code.',
  path: '/privacy-policy',
})

export default function PrivacyPolicyLayout({ children }: { children: ReactNode }) {
  return children
}

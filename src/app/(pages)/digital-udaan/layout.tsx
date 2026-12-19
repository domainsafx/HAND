import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Digital Udaan',
  description: 'HAND describes digital media training in photography, videography, video editing, and digital marketing.',
  path: '/digital-udaan',
  image: '/digital_udaan.jpeg',
})

export default function DigitalUdaanLayout({ children }: { children: ReactNode }) {
  return children
}

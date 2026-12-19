import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Community Gallery',
  description: 'View HAND photographs of livelihood skills training, education, tree planting, and community activities with descriptive captions.',
  path: '/gallery',
  image: '/gallery/hero.JPG',
})

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return children
}

import type { ReactNode } from 'react'
import { generateMetadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Volunteer with HAND',
  description: 'Ask HAND about current volunteer opportunities and submit your skills, availability, and contact details.',
  path: '/volunteer',
})

export default function VolunteerLayout({ children }: { children: ReactNode }) {
  return children
}

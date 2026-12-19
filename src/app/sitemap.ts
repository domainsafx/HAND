import type { MetadataRoute } from 'next'

const baseUrl = 'https://www.handngo.org'

const pages = [
  { path: '/', priority: 1.0, changeFrequency: 'monthly' as const },
  { path: '/about-us', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/domains/livelihood', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/domains/climate-change', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/domains/education', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/digital-udaan', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/gallery', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/partners', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/volunteer', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/donate', priority: 0.6, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.7, changeFrequency: 'yearly' as const },
  { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/terms-of-service', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/cookie-policy', priority: 0.3, changeFrequency: 'yearly' as const },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${baseUrl}${page.path}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))
}

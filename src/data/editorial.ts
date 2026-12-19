export type SuccessStory = {
  slug: string
  title: string
  introduction: string
  initialSituation: string
  supportReceived: string
  verifiedOutcome: string
  beneficiaryDisplayName: string
  program: string
  location?: string
  publishedAt: string
  image?: string
  imageAlt?: string
  consentConfirmed: boolean
  status: 'draft' | 'published'
}

export type ArticleSection = {
  heading: string
  body: string
}

export type Article = {
  slug: string
  title: string
  summary: string
  introduction: string
  sections: ArticleSection[]
  author: string
  category: string
  publishedAt: string
  updatedAt?: string
  image?: string
  imageAlt?: string
  relatedPrograms: string[]
  status: 'draft' | 'published'
}

// Add records only after HAND supplies source material and publication approval.
// The empty lists intentionally produce no public story or article pages.
export const successStories: SuccessStory[] = []
export const articles: Article[] = []

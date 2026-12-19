const siteUrl = 'https://www.handngo.org'

export default function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    '@id': `${siteUrl}/#organization`,
    name: 'HAND',
    alternateName: 'Human Action for Need and Development',
    url: siteUrl,
    logo: `${siteUrl}/logo_bg.png`,
    image: `${siteUrl}/og-image.png`,
    description: 'HAND describes work in livelihood skills, education, rural development, and climate-related initiatives.',
    email: 'hello@handngo.org',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '178, Chitrapuri Row House Road, Chitrapuri Colony',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      postalCode: '500104',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://www.linkedin.com/company/hand-human-action-for-need-and-development/',
      'https://www.instagram.com/handngo_org',
      'https://www.youtube.com/@HANDNGO1',
    ],
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'General information',
      email: 'hello@handngo.org',
      url: `${siteUrl}/contact`,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

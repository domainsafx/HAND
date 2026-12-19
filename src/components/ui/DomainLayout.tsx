import Image from 'next/image'
import Link from 'next/link'
import FloatingNavbar from './FloatingNavbar'
import Footer from './Footer'

interface CardData {
  id: string
  title: string
  description: string
  image?: string
  fullDescription?: string
}

interface DomainLayoutProps {
  heroImage: string
  heroTitle: string
  heroSubtitle: string
  heroButtonText: string
  heroButtonLink: string
  overviewTitle: string
  overviewDescription: string
  whatWeDoDescription: string
  overviewCards: CardData[]
}

const relatedPrograms = [
  { href: '/domains/livelihood', title: 'Livelihood skills' },
  { href: '/domains/education', title: 'Education' },
  { href: '/domains/climate-change', title: 'Climate and environment' },
]

export default function DomainLayout({
  heroImage,
  heroTitle,
  heroSubtitle,
  heroButtonText,
  heroButtonLink,
  overviewTitle,
  overviewDescription,
  whatWeDoDescription,
  overviewCards,
}: DomainLayoutProps) {
  return (
    <div className="w-full">
      <FloatingNavbar />

      <section className="relative min-h-[88vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src={heroImage} alt="" fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.1) 100%)' }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <span className="eyebrow mb-4 block" style={{ color: 'var(--clr-amber-light, #E8A55C)' }}>HAND Programs</span>
          <h1 className="text-5xl md:text-7xl font-800 text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            {heroTitle}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl leading-relaxed mb-8">{heroSubtitle}</p>
          <Link href={heroButtonLink} className="inline-flex px-7 py-3.5 rounded-full text-sm font-600 text-white" style={{ background: 'var(--clr-amber)' }}>
            {heroButtonText}
          </Link>
        </div>
      </section>

      <main>
        <section className="section-pad" style={{ background: 'var(--clr-cream)' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="eyebrow">Program overview</span>
              <h2 className="display-heading text-3xl md:text-4xl mt-4 mb-6">{overviewTitle}</h2>
              <p className="text-gray-600 leading-relaxed">{overviewDescription}</p>
            </div>
            <div>
              <h3 className="font-700 text-xl mb-4" style={{ color: 'var(--clr-earth)' }}>Activities and aims</h3>
              <p className="text-gray-600 leading-relaxed">{whatWeDoDescription}</p>
              <p className="text-sm text-gray-500 mt-5 leading-relaxed">
                Locations, dates, participant numbers, and measured outcomes will be added when HAND supplies verified records.
              </p>
            </div>
          </div>
        </section>

        <section id="initiatives" className="section-pad" style={{ background: 'white' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-3xl mb-12">
              <span className="eyebrow">Program details</span>
              <h2 className="display-heading text-3xl md:text-4xl mt-4">Activities described by HAND</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {overviewCards.map((card) => (
                <article key={card.id} className="rounded-3xl overflow-hidden border border-black/5 bg-white shadow-sm">
                  {card.image && (
                    <div className="relative h-56">
                      <Image src={card.image} alt={`${card.title}: ${card.description}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                    </div>
                  )}
                  <div className="p-7">
                    <h3 className="font-700 text-lg mb-3" style={{ color: 'var(--clr-earth)' }}>{card.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{card.description}</p>
                    {card.fullDescription && <p className="text-sm text-gray-600 leading-relaxed mt-4">{card.fullDescription}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-6" style={{ background: 'var(--clr-cream)' }}>
          <div className="max-w-7xl mx-auto">
            <h2 className="display-heading text-2xl md:text-3xl mb-6">Related program areas</h2>
            <div className="flex flex-wrap gap-3">
              {relatedPrograms.map((program) => (
                <Link key={program.href} href={program.href} className="rounded-full px-5 py-2.5 bg-white text-sm font-semibold hover:underline" style={{ color: 'var(--clr-earth)' }}>
                  {program.title}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6" style={{ background: 'var(--clr-earth)' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-white font-800 text-3xl md:text-4xl mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
              Ask HAND about current activities
            </h2>
            <p className="text-white/75 mb-8 leading-relaxed">
              Contact the organization to ask about program details, participation, or partnerships.
            </p>
            <Link href="/contact" className="inline-flex px-8 py-3.5 rounded-full text-sm font-600 text-white" style={{ background: 'var(--clr-amber)' }}>
              Contact HAND
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

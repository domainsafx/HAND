import Link from 'next/link'
import FloatingNavbar from '@/components/ui/FloatingNavbar'
import Footer from '@/components/ui/Footer'
import PageHero from '@/components/ui/PageHero'
import TeamSection from '@/components/ui/Team'
import ApproachSection from '@/components/ui/Stats'
import ImageGallery from '@/components/ui/ImageGallery'

const programs = [
  { title: 'Livelihood skills', description: "Tailoring, handicrafts, digital media, and leaf-plate making are described in HAND's supplied livelihood material.", href: '/domains/livelihood' },
  { title: 'Education', description: 'The supplied education material covers learning support, digital learning, adolescence education, STEM, and spoken English.', href: '/domains/education' },
  { title: 'Climate and environment', description: 'HAND describes eco-friendly leaf plates as a way to connect sustainable practices and livelihood skills.', href: '/domains/climate-change' },
]

export default function AboutUs() {
  return (
    <div className="w-full">
      <FloatingNavbar />
      <PageHero
        eyebrow="Who We Are"
        title="Human Action for"
        titleAccent="Need and Development"
        subtitle="HAND works with underserved communities through skills, education, livelihoods, and climate-related initiatives."
        backgroundImage="/images/about.png"
      />

      <main>
        <section className="section-pad" style={{ background: 'white' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-10">
            <span className="eyebrow">Organization overview</span>
            <h2 className="display-heading text-3xl md:text-4xl mt-4 mb-6">Development begins with people</h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              HAND (Human Action for Need and Development) is a non-governmental organization whose supplied organizational material describes work in skill development, rural development, education, livelihood generation, and climate change. Its stated focus includes supporting women and young people with practical skills, knowledge, and opportunities.
            </p>
            <p className="text-gray-600 leading-relaxed">
              The organization describes its approach as grassroots-driven, with community participation, capacity building, and collaboration intended to support inclusive and sustainable development.
            </p>
          </div>
        </section>

        <section className="section-pad" style={{ background: 'var(--clr-cream)' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-3xl p-8 md:p-10 bg-white">
              <span className="eyebrow">Our Mission</span>
              <p className="display-heading text-2xl md:text-3xl mt-4 leading-snug">
                To enable inclusive and sustainable development by strengthening livelihoods, fostering resilience, advancing education and health, and empowering marginalized communities to become self-reliant.
              </p>
            </article>
            <article className="rounded-3xl p-8 md:p-10 bg-white">
              <span className="eyebrow">Our Vision</span>
              <p className="display-heading text-2xl md:text-3xl mt-4 leading-snug">
                To empower underserved communities across India through access to education, healthcare, sustainable livelihoods, and digital connectivity, supporting self-reliance and long-term development.
              </p>
            </article>
          </div>
        </section>

        <section className="section-pad" style={{ background: 'white' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-3xl mb-10">
              <span className="eyebrow">Organizational activities</span>
              <h2 className="display-heading text-3xl md:text-4xl mt-4">Programs described by HAND</h2>
              <p className="text-gray-600 leading-relaxed mt-4">
                These summaries use the program material supplied for this website. Dates, locations, participant counts, and measured results will be added when HAND provides verified records.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {programs.map((program) => (
                <article key={program.href} className="rounded-3xl p-7" style={{ background: 'var(--clr-cream)' }}>
                  <h3 className="font-700 text-lg mb-3" style={{ color: 'var(--clr-earth)' }}>{program.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{program.description}</p>
                  <Link href={program.href} className="inline-flex mt-5 text-sm font-semibold hover:underline" style={{ color: 'var(--clr-earth)' }}>
                    Read about this work <span aria-hidden="true" className="ml-2">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ApproachSection />
        <ImageGallery />
        <TeamSection />

        <section className="py-16 px-6" style={{ background: 'var(--clr-earth)' }}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="display-heading text-3xl md:text-4xl text-white mb-4">Contact HAND</h2>
            <p className="text-white/75 leading-relaxed mb-7">Ask about current programs, partnerships, or ways to participate.</p>
            <Link href="/contact" className="inline-flex rounded-full px-7 py-3 text-sm font-semibold text-white" style={{ background: 'var(--clr-amber)' }}>
              Contact the organization
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

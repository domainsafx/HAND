import Link from 'next/link'
import FloatingNavbar from '@/components/ui/FloatingNavbar'
import Footer from '@/components/ui/Footer'
import PageHero from '@/components/ui/PageHero'

export default function DonatePage() {
  return (
    <div className="w-full">
      <FloatingNavbar />
      <PageHero
        eyebrow="Support HAND"
        title="Ask about"
        titleAccent="contributing"
        subtitle="Contact the organization for current contribution options and the documents relevant to your enquiry."
        backgroundImage="/images/donate.png"
      />

      <main className="section-pad" style={{ background: 'var(--clr-cream)' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="rounded-3xl bg-white p-8 md:p-12 shadow-sm">
            <span className="eyebrow">Contribution enquiries</span>
            <h2 className="display-heading text-3xl md:text-4xl mt-4 mb-5">Speak with HAND before making a contribution</h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              Online payment checkout is not available on this website. Contact HAND directly to ask about current contribution methods, the intended use of funds, and any supporting documents.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Tax eligibility, receipts, and project allocations depend on current organizational records. Please confirm these details with HAND before contributing.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex rounded-full px-7 py-3 text-sm font-semibold text-white" style={{ background: 'var(--clr-earth)' }}>
                Contact HAND
              </Link>
              <a href="mailto:hello@handngo.org" className="inline-flex rounded-full px-7 py-3 text-sm font-semibold border border-black/15 hover:bg-black/5">
                Email hello@handngo.org
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
            <article className="rounded-2xl bg-white p-6">
              <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--clr-earth)' }}>Volunteer</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">Share your skills and ask about current volunteer opportunities.</p>
              <Link href="/volunteer" className="text-sm font-semibold hover:underline" style={{ color: 'var(--clr-earth)' }}>Volunteer with HAND →</Link>
            </article>
            <article className="rounded-2xl bg-white p-6">
              <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--clr-earth)' }}>Partnerships</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">Contact HAND to discuss collaboration on its community development work.</p>
              <Link href="/partners" className="text-sm font-semibold hover:underline" style={{ color: 'var(--clr-earth)' }}>Explore partnerships →</Link>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

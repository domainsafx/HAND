import Link from 'next/link'
import Footer from '@/components/ui/Footer'

export default function TermsOfService() {
  return (
    <div className="w-full min-h-screen">
      <main className="max-w-4xl mx-auto px-6 py-24">
        <Link href="/" className="text-sm font-semibold hover:underline" style={{ color: 'var(--clr-earth)' }}>← Home</Link>
        <h1 className="display-heading text-4xl md:text-5xl mt-8 mb-3">Website Terms of Use</h1>
        <p className="text-sm text-gray-500 mb-10">Updated 19 December 2026</p>

        <div className="bg-white rounded-3xl shadow-sm p-7 md:p-10 space-y-9 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Using this website</h2>
            <p>This website provides information about HAND (Human Action for Need and Development), its stated program areas, and ways to contact the organization. Program availability and details may change; contact HAND to confirm current information.</p>
            <p className="mt-3">Use the website lawfully. Do not interfere with its operation, submit malicious content, or use its forms to send information you do not have permission to share.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Forms and contributions</h2>
            <p>Contact and volunteer form submissions are handled as described in the <Link href="/privacy-policy" className="underline">Privacy Policy</Link>. Online payment checkout is not currently available on this website. Contact HAND directly for current contribution options and relevant documents.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Website content and external services</h2>
            <p>Text, photographs, and other materials on this site are provided by or for HAND. Contact the organization before reproducing materials. Links to third-party services are provided for convenience; those services operate under their own terms and privacy practices.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>Questions about this website can be sent to <a className="underline" href="mailto:hello@handngo.org">hello@handngo.org</a> or through the <Link href="/contact" className="underline">contact page</Link>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

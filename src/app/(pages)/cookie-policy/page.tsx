import Link from 'next/link'
import Footer from '@/components/ui/Footer'

export default function CookiePolicy() {
  return (
    <div className="w-full min-h-screen">
      <main className="max-w-4xl mx-auto px-6 py-24">
        <Link href="/" className="text-sm font-semibold hover:underline" style={{ color: 'var(--clr-earth)' }}>← Home</Link>
        <h1 className="display-heading text-4xl md:text-5xl mt-8 mb-3">Cookie Policy</h1>
        <p className="text-sm text-gray-500 mb-10">Updated 19 December 2026</p>

        <div className="bg-white rounded-3xl shadow-sm p-7 md:p-10 space-y-9 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">What the site uses</h2>
            <p>The application code reviewed does not include an analytics service or a site-controlled cookie preference tool. The site loads Google AdSense advertising code. Google may use or read cookies and similar technologies, including web beacons, IP addresses, or other identifiers, to serve or measure ads.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Advertising cookies</h2>
            <p>Google and its advertising partners may use information about visits to this and other sites to serve and measure advertising. Personalized advertising depends on the settings used by Google, the publisher, and the visitor. Read <a className="underline" href="https://support.google.com/adsense/answer/7549925" target="_blank" rel="noopener noreferrer">how AdSense uses cookies</a> and manage personalization in <a className="underline" href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Your choices</h2>
            <p>You can block or clear cookies through your browser settings. If you change those settings, some site or advertising behavior may change. For details about form information and advertising technologies, read the <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>For questions about this policy, email <a className="underline" href="mailto:hello@handngo.org">hello@handngo.org</a>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

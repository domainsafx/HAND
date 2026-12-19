import Link from 'next/link'
import Footer from '@/components/ui/Footer'

export default function PrivacyPolicy() {
  return (
    <div className="w-full min-h-screen">
      <main className="max-w-4xl mx-auto px-6 py-24">
        <Link href="/" className="text-sm font-semibold hover:underline" style={{ color: 'var(--clr-earth)' }}>← Home</Link>
        <h1 className="display-heading text-4xl md:text-5xl mt-8 mb-3">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-10">Updated 19 December 2026</p>

        <div className="bg-white rounded-3xl shadow-sm p-7 md:p-10 space-y-9 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Information you submit</h2>
            <p>When you use the contact form, HAND receives your name, email address, phone number, subject, and message. When you use the volunteer form, HAND receives your name, email address, phone number, city, skills, availability, and message.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">How form information is handled</h2>
            <p>Contact messages are sent to HAND&apos;s configured email account. Volunteer applications are sent to that email account and to a Google Apps Script endpoint configured by HAND. Google and the email service provider process information to deliver these services under their own terms and privacy practices.</p>
            <p className="mt-3">The application does not define a retention period for these submissions. For questions about access, correction, or deletion of a form submission, contact HAND at <a className="underline" href="mailto:hello@handngo.org">hello@handngo.org</a>.</p>
            <p className="mt-3">This website does not currently offer online payment checkout. Do not submit payment-card details through its forms.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Advertising and Google AdSense</h2>
            <p>This website loads Google AdSense advertising code. Google and its advertising partners may use cookies, web beacons, IP addresses, or similar identifiers to serve or measure ads. Depending on your and the publisher&apos;s settings, advertising cookies may be used for personalized advertising based on previous visits to this or other sites.</p>
            <p className="mt-3">Learn <a className="underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses data on partner sites</a> and manage personalization in <a className="underline" href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Cookies and similar technologies</h2>
            <p>The application code reviewed does not include an analytics package or a site-controlled cookie preference tool. Google advertising code may use or read advertising cookies and similar technologies. You can manage or clear cookies through your browser; changing browser settings can affect how sites and ads work. See the <Link href="/cookie-policy" className="underline">Cookie Policy</Link> for more information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Data security and third parties</h2>
            <p>Form submissions pass through the services described above. Those providers apply their own security and privacy practices. HAND should be contacted directly for questions about access to its mailbox or volunteer records.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>For privacy questions, contact <a className="underline" href="mailto:hello@handngo.org">hello@handngo.org</a> or write to HAND at 178, Chitrapuri Row House Road, Chitrapuri Colony, Hyderabad, Telangana 500104.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

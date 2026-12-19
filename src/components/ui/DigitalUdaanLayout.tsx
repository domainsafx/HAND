import Image from 'next/image'
import Link from 'next/link'
import { Camera, Clapperboard, Megaphone } from 'lucide-react'

const skills = [
  {
    icon: Camera,
    title: 'Photography',
    description: "Camera practice and photography are named in HAND's supplied digital media training description.",
  },
  {
    icon: Camera,
    title: 'Videography',
    description: 'The supplied material includes videography as a practical digital media skill.',
  },
  {
    icon: Clapperboard,
    title: 'Video editing',
    description: 'HAND describes video editing as one of the skills included in its training.',
  },
  {
    icon: Megaphone,
    title: 'Digital marketing',
    description: 'Digital marketing is listed in the program material as a training area.',
  },
]

export default function DigitalUdaanLayout() {
  return (
    <div className="w-full">
      <section className="relative min-h-[80vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/digital_udaan.jpeg" alt="Participants gathered at a HAND vocational training center" fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/50 to-indigo-900/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <span className="eyebrow mb-4 block text-indigo-200">HAND Program · Livelihood</span>
          <h1 className="text-5xl md:text-7xl font-800 text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.05 }}>
            Digital Udaan
          </h1>
          <p className="text-white/80 text-lg max-w-2xl leading-relaxed mb-8">
            HAND&apos;s supplied program description covers practical digital media skills for women and young people.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="inline-flex px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-600">
              Ask about current activities
            </Link>
            <Link href="/domains/livelihood" className="inline-flex px-7 py-3.5 rounded-full text-sm font-semibold text-white border border-white/40 hover:bg-white/10">
              Other livelihood programs
            </Link>
          </div>
        </div>
      </section>

      <main>
        <section className="section-pad" style={{ background: 'var(--clr-cream)' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow" style={{ color: '#3c4b98' }}>Program overview</span>
              <h2 className="display-heading text-3xl md:text-4xl mt-4 mb-6">Learn by making</h2>
              <p className="text-gray-600 leading-relaxed">
                HAND describes digital technology and media training as hands-on learning in content creation, photography, videography, video editing, and digital marketing. Its supplied description says participants work on practical projects.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                Current schedules, locations, eligibility, cohort details, and outcomes have not been provided here. Contact HAND for the latest information.
              </p>
            </div>
            <div className="rounded-3xl p-8 md:p-10 bg-white shadow-sm">
              <h3 className="font-700 text-xl mb-5" style={{ color: '#3c4b98' }}>Training areas in HAND&apos;s material</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                {skills.map((skill) => (
                  <li key={skill.title} className="flex gap-3 items-start">
                    <skill.icon aria-hidden="true" size={18} className="mt-0.5 shrink-0" style={{ color: '#3c4b98' }} />
                    <span><strong>{skill.title}:</strong> {skill.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-3xl mb-10">
              <span className="eyebrow" style={{ color: '#3c4b98' }}>Skills covered</span>
              <h2 className="display-heading text-3xl md:text-4xl mt-4">Digital media training</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {skills.map((skill) => (
                <article key={skill.title} className="rounded-2xl p-6 border border-indigo-100 bg-indigo-50/50">
                  <skill.icon aria-hidden="true" size={26} style={{ color: '#3c4b98' }} />
                  <h3 className="font-700 text-lg mt-4 mb-2">{skill.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{skill.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-6" style={{ background: '#222640' }}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-white font-800 text-3xl md:text-4xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Ask about Digital Udaan</h2>
            <p className="text-white/75 leading-relaxed mb-7">Contact HAND to confirm the program&apos;s current schedule and participation details.</p>
            <Link href="/contact" className="inline-flex rounded-full px-7 py-3 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-600">Contact HAND</Link>
          </div>
        </section>
      </main>
    </div>
  )
}

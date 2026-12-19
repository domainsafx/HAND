import Image from 'next/image'
import Link from 'next/link'

const focusAreas = [
  {
    number: '01',
    title: 'Livelihood skills',
    description: 'HAND describes practical training in leaf-plate making, tailoring, handicrafts, and digital media for women and young people.',
    image: '/ourwork/plates1.jpg',
    alt: 'Two women working with leaves during leaf-plate training',
    href: '/domains/livelihood',
    action: 'Explore livelihood work',
  },
  {
    number: '02',
    title: 'Education',
    description: 'The education program descriptions include learning support, digital-learning exposure, adolescence education, STEM, and spoken English.',
    image: '/ourwork/school1.jpg',
    alt: 'A school gathering with a HAND program banner',
    href: '/domains/education',
    action: 'Explore education work',
  },
  {
    number: '03',
    title: 'Climate and environment',
    description: 'HAND promotes eco-friendly leaf plates as an alternative to disposable plastic and connects the work with livelihood skills.',
    image: '/ourwork/plates1.jpg',
    alt: 'Two women working with leaves during leaf-plate training',
    href: '/domains/climate-change',
    action: 'Explore climate work',
  },
]

export default function WhatWeDoSection() {
  return (
    <section id="what-we-do-section" className="section-pad" style={{ background: 'white' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <span className="eyebrow">What HAND does</span>
          <h2 className="display-heading text-4xl md:text-5xl mt-4">
            Skills, learning, and<br />
            <em style={{ color: 'var(--clr-earth)', fontStyle: 'italic' }}>community development</em>
          </h2>
          <p className="text-gray-600 mt-5 leading-relaxed">
            HAND&apos;s supplied program material describes these three connected areas. Each page explains the activities described by the organization and separates program aims from measured outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {focusAreas.map((area) => (
            <article key={area.href} className="overflow-hidden rounded-3xl bg-white border border-black/5 shadow-sm transition-shadow hover:shadow-lg">
              <div className="relative h-60">
                <Image src={area.image} alt={area.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" />
              </div>
              <div className="p-7">
                <span className="eyebrow">{area.number}</span>
                <h3 className="display-heading text-2xl mt-2 mb-3">{area.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed min-h-[5rem]">{area.description}</p>
                <Link href={area.href} className="inline-flex items-center mt-5 text-sm font-semibold hover:underline" style={{ color: 'var(--clr-earth)' }}>
                  {area.action} <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

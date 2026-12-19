'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import {
  Sprout,
  ChartColumn,
  Handshake
} from 'lucide-react'

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('in-view') },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

export default function AboutSection() {
  const leftRef = useReveal()
  const rightRef = useReveal()
  const statsRef = useReveal()

  return (
    <section id="about-section" className="section-pad" style={{ background: 'var(--clr-cream)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top row: text + image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">

          {/* Left — text */}
          <div ref={leftRef} className="reveal reveal-left">
            <span className="eyebrow">About HAND</span>
            <h2 className="display-heading text-4xl md:text-5xl mt-4 mb-6">
              Empowering people.<br />
              <em style={{ color: 'var(--clr-earth)', fontStyle: 'italic' }}>Enabling development.</em>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-base">
              HAND (Human Action for Need and Development) works with underserved communities through skill development, rural development, education, livelihood generation, and climate-related initiatives. The organization says its work focuses especially on women and young people.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 text-base">
              HAND&apos;s stated mission is to enable inclusive and sustainable development by strengthening livelihoods, fostering resilience, advancing education and health, and supporting marginalized communities to become self-reliant.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="/about-us"
                className="px-6 py-3 rounded-full text-sm font-600 text-white transition-all hover:scale-105"
                style={{ background: 'var(--clr-earth)' }}
              >
                About HAND
              </a>
              <a
                href="/donate"
                className="px-6 py-3 rounded-full text-sm font-600 border-2 transition-all hover:scale-105"
                style={{ borderColor: 'var(--clr-amber)', color: 'var(--clr-amber)' }}
              >
                Support Us
              </a>
            </div>
          </div>

          {/* Right — image mosaic */}
          <div ref={rightRef} className="reveal reveal-right">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-52 rounded-2xl overflow-hidden">
                <Image src="/images/meeting1.jpg" alt="HAND team members at a community meeting" fill className="object-cover" />
              </div>
              <div className="relative h-52 rounded-2xl overflow-hidden mt-8">
                <Image src="/ourwork/food1.png" alt="Food items prepared for community distribution" fill className="object-cover" />
              </div>
              <div className="relative h-52 rounded-2xl overflow-hidden -mt-4">
                <Image src="/images/gudivada.jpg" alt="Community members at a HAND program" fill className="object-cover" />
              </div>
              <div className="relative h-52 rounded-2xl overflow-hidden -mt-12">
                <Image src="/ourwork/school1.jpg" alt="A school gathering with a HAND program banner" fill className="object-cover rounded-2xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Core values strip */}
        <div ref={statsRef} className="reveal">
          <div
            className="rounded-3xl p-10 grid grid-cols-1 md:grid-cols-3 gap-8"
            style={{ background: 'var(--clr-earth)' }}
          >
            {[
              {
                icon: Sprout,
                title: 'Community Participation',
                desc: 'HAND describes community participation as a foundation for its development work.',
              },
              {
                icon: ChartColumn,
                title: 'Capacity Building',
                desc: 'The organization focuses on skills, knowledge, and opportunities that support self-reliance.',
              },
              {
                icon: Handshake,
                title: 'Collaboration',
                desc: 'HAND identifies collaboration with stakeholders, government bodies, corporate partners, and local communities as part of its approach.',
              },
            ].map((v, i) => (
              <div key={i} className="flex flex-col gap-3">
                <div
                  className="w-14 h-14 rounded-full border-2 flex items-center justify-center bg-white/10 backdrop-blur-sm"
                  style={{
                    borderColor: 'rgba(255,255,255,0.35)',
                    color: '#fff',
                  }}
                >
                  <v.icon size={28} strokeWidth={2} />
                </div>
                <h3 className="text-white font-700 text-lg">{v.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { galleryItems } from '@/data/gallery'

const rows = [galleryItems.slice(0, 3), galleryItems.slice(3)]

export default function OurWorkSection() {
  const headerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('in-view') },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="section-pad overflow-hidden" style={{ background: 'var(--clr-charcoal)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={headerRef} className="reveal text-center mb-16">
          <span className="eyebrow" style={{ color: 'var(--clr-amber-light, #E8A55C)' }}>Photos from HAND&apos;s activities</span>
          <h2 className="mt-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Activities in <em style={{ color: 'var(--clr-amber)', fontStyle: 'italic' }}>view</em>
          </h2>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
            Captions identify the visible activity or banner. Open the gallery for fuller context.
          </p>
          <Link href="/gallery" className="inline-flex mt-5 text-sm font-semibold text-white underline underline-offset-4">View the gallery</Link>
        </div>
      </div>

      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="relative w-full overflow-hidden mb-4" aria-label={rowIndex === 0 ? 'Livelihood and skills activity photographs' : 'Education and community activity photographs'}>
          <div className={`flex w-[200%] ${rowIndex === 0 ? 'animate-scroll-auto' : 'animate-scroll-auto-reverse'} hover:pause`}>
            {[...row, ...row].map((item, index) => (
              <figure key={`${item.id}-${index}`} aria-hidden={index >= row.length} className="relative flex-shrink-0 w-72 h-52 mx-2 rounded-2xl overflow-hidden">
                <Image src={item.image} alt={index >= row.length ? '' : item.alt} fill sizes="288px" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pt-12 pb-3 text-white">
                  <span className="block text-[10px] uppercase tracking-wider text-white/70">{item.category}</span>
                  <span className="block text-sm font-semibold">{item.title}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

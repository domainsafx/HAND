import Image from 'next/image'
import Link from 'next/link'
import { galleryItems } from '@/data/gallery'

export default function ImageGallery() {
  return (
    <section className="section-pad" style={{ background: 'var(--clr-cream)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <span className="eyebrow">Photographs from HAND&apos;s work</span>
          <h2 className="display-heading text-4xl md:text-5xl mt-4">Activities in view</h2>
          <p className="mt-5 text-gray-600 leading-relaxed">
            Captions describe visible activity or text in the photographs. Dates and locations are not shown where HAND has not supplied verified details.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <figure>
                <div className="relative aspect-[4/3]">
                  <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                </div>
                <figcaption className="p-6">
                  <span className="eyebrow">{item.category}</span>
                  <h3 className="font-700 text-lg mt-2 mb-2" style={{ color: 'var(--clr-earth)' }}>{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.caption}</p>
                  {item.href && (
                    <Link href={item.href} className="inline-flex mt-4 text-sm font-semibold hover:underline" style={{ color: 'var(--clr-earth)' }}>
                      Related program <span aria-hidden="true" className="ml-2">→</span>
                    </Link>
                  )}
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/gallery" className="inline-flex rounded-full px-6 py-3 text-sm font-semibold text-white" style={{ background: 'var(--clr-earth)' }}>
            View the gallery
          </Link>
        </div>
      </div>
    </section>
  )
}

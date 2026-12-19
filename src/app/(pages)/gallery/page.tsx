import Image from 'next/image'
import Link from 'next/link'
import FloatingNavbar from '@/components/ui/FloatingNavbar'
import Footer from '@/components/ui/Footer'
import PageHero from '@/components/ui/PageHero'
import { galleryItems } from '@/data/gallery'

const categories = [...new Set(galleryItems.map((item) => item.category))]

export default function GalleryPage() {
  return (
    <div className="w-full bg-white">
      <FloatingNavbar />
      <PageHero
        eyebrow="HAND in photographs"
        title="Community"
        titleAccent="Gallery"
        subtitle="Photographs grouped by the activities and program areas they show. Captions use visible details; no dates or locations are added without verified records."
        backgroundImage="/gallery/hero.JPG"
      />

      <main className="section-pad" style={{ background: 'var(--clr-cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-12 max-w-3xl">
            <h2 className="display-heading text-3xl md:text-4xl">Photos from activities</h2>
            <p className="text-gray-600 leading-relaxed mt-4">
              The collection includes livelihood training, a school gathering, and community activity. HAND has not provided dates or locations for these photographs.
            </p>
          </div>

          <nav aria-label="Gallery categories" className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <a key={category} href={`#${category.toLowerCase().replaceAll(' ', '-')}`} className="rounded-full px-4 py-2 text-sm font-semibold bg-white hover:underline" style={{ color: 'var(--clr-earth)' }}>
                {category}
              </a>
            ))}
          </nav>

          <div className="space-y-16">
            {categories.map((category) => (
              <section key={category} id={category.toLowerCase().replaceAll(' ', '-')} aria-labelledby={`${category.toLowerCase().replaceAll(' ', '-')}-heading`}>
                <h2 id={`${category.toLowerCase().replaceAll(' ', '-')}-heading`} className="display-heading text-2xl md:text-3xl mb-6">{category}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {galleryItems.filter((item) => item.category === category).map((item) => (
                    <article key={item.id} className="overflow-hidden rounded-3xl bg-white shadow-sm">
                      <figure>
                        <div className="relative aspect-[4/3]">
                          <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                        </div>
                        <figcaption className="p-6">
                          <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--clr-earth)' }}>{item.title}</h3>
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
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

const approach = [
  {
    title: 'Community participation',
    description: 'HAND describes grassroots participation as central to the way it plans development work.',
  },
  {
    title: 'Capacity building',
    description: 'Its program material focuses on practical skills, knowledge, and opportunities that support self-reliance.',
  },
  {
    title: 'Inclusive development',
    description: 'The organization identifies women, children, youth, and underserved communities among the people its work aims to support.',
  },
  {
    title: 'Collaboration',
    description: "HAND's stated approach includes working with stakeholders, government bodies, corporate partners, and local communities.",
  },
]

export default function StatsSection() {
  return (
    <section id="approach-section" className="section-pad" style={{ background: 'var(--clr-cream-dark, #EDE8E1)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="eyebrow">Our approach</span>
          <h2 className="display-heading text-4xl md:text-5xl mt-4">
            How HAND describes<br />
            <em style={{ color: 'var(--clr-earth)', fontStyle: 'italic' }}>its work</em>
          </h2>
          <p className="text-gray-600 mt-5 leading-relaxed">
            These are the principles stated in HAND&apos;s organizational material, not impact statistics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {approach.map((item) => (
            <article key={item.title} className="rounded-3xl p-7 bg-white shadow-sm">
              <h3 className="font-700 text-lg mb-3" style={{ color: 'var(--clr-earth)' }}>{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

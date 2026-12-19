export type GalleryItem = {
  id: string
  category: string
  title: string
  caption: string
  image: string
  alt: string
  href?: string
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'leaf-plate-training',
    category: 'Livelihood skills',
    title: 'Leaf-plate making',
    caption: 'Two participants work with leaves during a Vistaraku plate-making activity.',
    image: '/ourwork/plates1.jpg',
    alt: 'Two women hold leaves while making leaf plates',
    href: '/domains/livelihood',
  },
  {
    id: 'grama-shakti-skills',
    category: 'Livelihood skills',
    title: 'Grama Shakti skills gathering',
    caption: 'Participants meet beneath a HAND Grama Shakti banner describing skills and entrepreneurship.',
    image: '/gallery/grama_shakti_1.jpg',
    alt: 'Women gathered at a HAND Grama Shakti skills and entrepreneurship event',
    href: '/domains/livelihood',
  },
  {
    id: 'vocational-training-center',
    category: 'Skills training',
    title: 'Vocational training center gathering',
    caption: 'A group gathers in front of a HAND vocational training center banner.',
    image: '/ourwork/digital_udaan2.jpg',
    alt: 'Participants stand in front of a HAND vocational training center banner',
    href: '/digital-udaan',
  },
  {
    id: 'school-gathering',
    category: 'Education',
    title: 'School gathering',
    caption: 'Students and adults attend a school gathering with a HAND banner.',
    image: '/ourwork/school1.jpg',
    alt: 'Students seated at a school gathering with a HAND banner',
    href: '/domains/education',
  },
  {
    id: 'tree-planting',
    category: 'Climate and environment',
    title: 'Community tree planting',
    caption: 'A community member and children place soil around a young tree. The photo record does not include a date or location.',
    image: '/ourwork/climate.jpeg',
    alt: 'A man and two children tending a newly planted tree',
    href: '/domains/climate-change',
  },
  {
    id: 'community-mats',
    category: 'Community activity',
    title: 'Mats at a community gathering',
    caption: 'Community members hold patterned mats during a gathering.',
    image: '/gallery/Mat_donation1.jpeg',
    alt: 'Five women holding colorful patterned mats in a room',
  },
]

/** Company-wide details. Source: konnectrealty.com (header, footer, contact page). */
export const site = {
  name: 'Konnect Realty',
  tagline: 'Reliable Management for Valuable Properties.',
  subTagline: 'Your Trusted Property Management & Real Estate Partner in Chennai',
  url: 'https://konnectrealty.com',
  email: 'konnect@konnectrealty.com',
  phones: [
    { label: '+91 98840 68317', href: 'tel:+919884068317' },
    { label: '+91 96771 87333', href: 'tel:+919677187333' },
    { label: '044 - 4210 5815', href: 'tel:+914442105815' },
  ],
  address: {
    lines: ['New No.42, Old No.108, Kamaraj Avenue 2nd Street', 'Adyar, Chennai – 600020', 'Tamil Nadu, India'],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kamaraj+Avenue+2nd+Street+Adyar+Chennai+600020',
  },
  hours: 'Mon – Sat, 10 AM – 6 PM',
  membership: 'Member – Chennai Real Estate Agents Association',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/KonnectPropertyManagementServices/' },
    { label: 'Instagram', href: 'https://www.instagram.com/konnectwithus/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/konnect-realty/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@konnectpropertymanagements5043' },
  ],
} as const

/** Headline figures: values read from the live homepage counters and About page. */
export const stats = [
  { value: 15, suffix: '+', label: 'Years of property management in Chennai' },
  { value: 800, prefix: '₹', suffix: ' Cr+', label: 'Assets under management' },
  { value: 3500, suffix: '+', label: 'Happy families served' },
  { value: 100, suffix: '+', label: 'Long-term owner relationships' },
] as const

export type NavItem = { label: string; to: string; children?: { label: string; to: string; description?: string }[] }

/** URLs match the current WordPress slugs so existing search rankings are preserved. */
export const navigation: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about/' },
  {
    label: 'Services',
    to: '/konnect-services/',
    children: [
      { label: 'Property Management', to: '/property-management-services-in-chennai/', description: 'Tenants, rent & upkeep' },
      { label: 'Real Estate Services', to: '/real-estate-services-in-chennai/', description: 'Buy, sell & invest' },
      { label: 'Interiors & Renovation', to: '/interiors-and-furnishing-services/', description: 'Design to handover' },
      { label: 'Plot & Farm Maintenance', to: '/plot-farm-maintenance-service/', description: 'Protect vacant land' },
    ],
  },
  {
    label: 'Resources',
    to: '/blog-2/',
    children: [
      { label: 'Blogs', to: '/blog-2/', description: 'Guides for owners & NRIs' },
      { label: 'FAQs', to: '/faqs/', description: 'Answers to common questions' },
      { label: 'Projects', to: '/konnect-projects/', description: 'Our recent work' },
    ],
  },
  { label: 'Contact', to: '/contact/' },
]

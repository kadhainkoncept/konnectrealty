import type { AssetKey } from './assets'

/** Homepage + About copy. Verbatim from konnectrealty.com unless marked NEW. */

export const homeIntro = {
  title: 'Celebrating 15 years of Property Management',
  paragraphs: [
    'Konnect Realty is a trusted property management company in Chennai, helping NRIs, landlords, and homeowners manage, maintain, and grow their real estate investments for over 15 years. We offer a complete suite of property management services in Chennai—tenant placement, rent collection, property maintenance, repairs, interiors, resale, and plot management—handled by experienced on-ground teams.',
    'With ₹800 + Crore in assets under management and unmatched expertise in the Chennai real estate market, we deliver reliable execution, transparent communication, and total peace of mind for property owners living in India and abroad. Whether you’re an NRI with property in Chennai or a local homeowner seeking hassle-free rental management, Konnect Realty ensures your property is secure, well-maintained, and profitable.',
  ],
}

export const aboutWhoWeAre = [
  'Konnect Realty is a Chennai based property management and real estate company helping homeowners, landlords, and investors manage, maintain, and grow their property assets with confidence. With deep knowledge of the Chennai real estate market, we provide structured support for property management, tenant coordination, real estate transactions, interior furnishing, and plot maintenance.',
  'Our goal is simple. Property owners should not have to worry about the daily responsibilities of managing real estate. Through professional systems, reliable service partners, and transparent communication, we ensure that every property we oversee remains well maintained, properly managed, and positioned for long term value.',
  'Many of our clients include busy professionals, NRI property owners, and real estate investors who rely on our team for dependable property management services in Chennai and informed real estate guidance in Chennai.',
]

export const coreValues = [
  { title: 'Transparency', text: 'Whether it’s a maintenance update or a resale deal, our property management and real estate services are fully transparent—financially, operationally, and on-site.' },
  { title: 'Trust', text: 'Built over 100+ successful property management and real estate relationships with clients in Chennai and abroad.' },
  { title: 'Accountability', text: 'We own every outcome, and we act swiftly to set things right.' },
  { title: 'Excellence', text: 'From lease agreements to complex property investment services, we maintain industry-best standards.' },
  { title: 'Local Commitment', text: 'With 15 years of real estate expertise in Chennai and its suburbs, we are uniquely positioned to deliver exceptional value in property management and real estate services.' },
]

/** Titles are from the live About page; the one-line descriptions are NEW (the live page has none). */
export const differentiators = [
  { title: 'Complete Property & Real Estate Solutions', text: 'Management, transactions, interiors and land care from one accountable partner.' },
  { title: 'Designed for NRIs & Remote Owners', text: 'Remote-first reporting so you stay informed from anywhere in the world.' },
  { title: 'Local Market Expertise', text: 'Deep knowledge of Guduvanchery, ECR, T. Nagar, Madhavaram, Velachery and beyond.' },
  { title: 'In-House Execution', text: 'Our own on-ground teams handle the work, not a chain of middlemen.' },
  { title: 'Process-Driven Management', text: 'Structured checklists, inspections and documentation at every step.' },
  { title: 'Transparent, Honest Communication', text: 'Clear updates on tenants, rent, and maintenance, with no surprises.' },
]

export const whyChoose = {
  lead: 'Property owners trust Konnect Realty because we combine local market knowledge with professional systems that simplify property ownership. Our team focuses on reliability, transparency, and consistent service so owners can feel confident that their property is in good hands.',
  items: [
    { title: 'Complete Property Management Support', text: 'From tenant screening and rent collection to maintenance coordination, our property management services in Chennai handle the daily responsibilities that come with owning rental property.' },
    { title: 'Reliable Tenant and Property Oversight', text: 'We work to maintain strong tenant relationships, monitor property condition, and ensure rental homes remain well maintained and occupied by responsible tenants.' },
    { title: 'Transparent Communication and Updates', text: 'Owners receive clear updates about their property status, tenant matters, and maintenance work so they always remain informed even when they are not physically present.' },
    { title: 'Support Across the Entire Property Lifecycle', text: 'Our services extend beyond management to include real estate services in Chennai, interior furnishing solutions, and plot maintenance support for landowners.' },
  ],
}

export const approach = [
  'At Konnect Realty, we believe property ownership should feel structured and secure rather than complicated. Our approach focuses on combining professional oversight with practical local knowledge to help clients manage their properties efficiently and make informed real estate decisions.',
  'For rental property owners, our property management services in Chennai ensure that tenant coordination, rent tracking, maintenance supervision, and routine inspections are handled consistently. This allows owners to generate rental income without being involved in everyday operational tasks.',
  'For buyers and investors, our real estate services in Chennai provide guidance on property selection, investment opportunities, and transaction coordination. We help clients identify properties with strong rental potential, future appreciation, and long term stability.',
  'By integrating property management, real estate advisory, interior furnishing, and land maintenance services, Konnect Realty offers a single trusted partner for property owners at every stage of their real estate journey.',
]

export type Project = {
  title: string
  location: string
  category: string
  image: AssetKey
  summary: string
  story: string[]
}

/** Seela Mart and Marie Claire stories are verbatim. Fika & Bhavyam have no write-up on the live site (template text). */
export const projects: Project[] = [
  {
    title: 'Seela Mart – A Vision Transformed in Adyar',
    location: 'Adyar',
    category: 'Commercial repositioning',
    image: 'projSeelaMart',
    summary:
      'We converted a former eye hospital into a 9,000 sq. ft. commercial hub in Adyar, now home to a Korean supermarket, a women’s fitness studio, and a Singapore-based engineering company.',
    story: [
      'On Kamaraj Nagar Second Street, Adyar, stood a building that once operated as Smart Vision, a well-known eye hospital. While functional, it carried far more potential than a single-purpose space. When Konnect Realty took over its management, our goal was not just upkeep but maximizing value. We envisioned a multi-business ecosystem that would diversify tenants, enhance returns, and add vibrancy to the neighborhood.',
      'The transformation saw each of the three floors (3,000 sq. ft. each) repurposed into unique commercial spaces. The ground floor became Seela Mart, a Korean supermarket that brings global flavors to the local community, and the next floor turned into Pink Gym, a dedicated fitness studio.',
    ],
  },
  {
    title: 'Marie Claire Salon – Luxury Finds Its Space in Indira Nagar',
    location: 'Indira Nagar',
    category: 'Tenant placement',
    image: 'projMarieClaire',
    summary:
      'In just one month, we helped Marie Claire, a global luxury salon brand, secure a 1,100 sq. ft. space in Indira Nagar, perfectly suited for their business needs.',
    story: [
      'In Indira Nagar, a former Fitness One gym equipment store stood vacant, waiting for the right purpose. The challenge was not just filling the space but finding a tenant whose brand matched the premium character of the location. That’s where Konnect Realty stepped in. Leveraging our market insight and network, we identified Marie Claire, an internationally recognized luxury salon, as the ideal fit. Within just one month, we successfully facilitated the match, securing the 1,100 sq. ft. property for their Chennai expansion.',
      'For the property owner, it meant attracting a prestigious and reliable global tenant. For Marie Claire, it meant stepping into a location that offered both visibility and accessibility for their target clientele. Today, the space thrives as a high-end beauty destination, proving that the right tenant-property match creates lasting value for everyone involved.',
    ],
  },
  {
    title: 'Fika – Redefining Café Culture in Gandhi Nagar',
    location: 'Gandhi Nagar',
    category: 'Hospitality',
    image: 'projFika',
    summary: 'A Gandhi Nagar space leased to Fika, a café bringing a relaxed coffee-house culture to the neighbourhood. We matched the property with a hospitality tenant suited to its street-front footfall.', // draft: confirm details with the team
    story: [],
  },
  {
    title: 'Bhavyam – A South Indian Culinary Landmark in Anna Nagar',
    location: 'Anna Nagar',
    category: 'Hospitality',
    image: 'projBhavyam',
    summary: 'An Anna Nagar property leased to Bhavyam, a South Indian restaurant serving traditional meals. We found a hospitality tenant that fits the area’s busy dining scene.', // draft: confirm details with the team
    story: [],
  },
]

export type Post = { title: string; date: string; href: string; image: AssetKey; excerpt?: string }

/** Blog posts live on the WordPress site; the cards link there. */
const wp = 'https://konnectrealty.com'
export const posts: Post[] = [
  { title: 'Furnished vs Unfurnished Apartments in Chennai: Which Is Better for NRI Landlords?', date: '2026-12-06', href: `${wp}/2026/12/06/furnished-vs-unfurnished-apartments-in-chennai-which-is-better-for-nri-landlords/`, image: 'blogFurnished' },
  { title: 'Tenant Screening in Chennai: A Landlord’s Guide', date: '2026-11-26', href: `${wp}/2026/11/26/tenant-screening-in-chennai-a-landlords-guide/`, image: 'blogTenantScreening' },
  { title: 'What Happens When Tenants Leave? A Landlord’s Guide', date: '2026-11-16', href: `${wp}/2026/11/16/what-happens-when-tenants-leave-a-landlords-guide/`, image: 'blogTenantsLeave' },
  { title: 'Chennai Property Tax Reassessment: A Practical Guide for Property Owners', date: '2026-11-13', href: `${wp}/2026/11/13/chennai-property-tax-reassessment-a-practical-guide-for-property-owners/`, image: 'blogPropertyTax' },
  { title: 'Why NRI Homeowners Need Professional Residential Property Management in Chennai', date: '2026-10-28', href: `${wp}/2026/10/28/why-nri-homeowners-need-professional-residential-property-management-in-chennai/`, image: 'blogNriHomeowners' },
  { title: 'What Does a Property Management Company Do? A Complete Guide for Property Owners', date: '2026-10-23', href: `${wp}/2026/10/23/what-does-a-property-management-company-do-a-complete-guide-for-property-owners/`, image: 'blogPmGuide' },
  { title: 'The Cost of Rental Vacancy in Chennai', date: '2026-10-22', href: `${wp}/2026/10/22/the-cost-of-rental-vacancy-in-chennai/`, image: 'blogVacancy' },
  { title: 'How to Compare Property Management Charges in Chennai: Fees, Services and Questions to Ask', date: '2026-10-17', href: `${wp}/2026/10/17/how-to-compare-property-management-charges-in-chennai-fees-services-and-questions-to-ask/`, image: 'blogPmCharges' },
  { title: 'Vacant Property Management in Chennai: How to Protect an Empty Home', date: '2026-10-08', href: `${wp}/2026/10/08/vacant-property-management-in-chennai-how-to-protect-an-empty-home/`, image: 'blogVacantProperty' },
  { title: 'What Happens When a Tenant Vacates? A Property Owner’s Guide', date: '2026-08-18', href: `${wp}/2026/08/18/what-happens-when-a-tenant-vacates-a-property-owners-guide/`, image: 'blogTenantVacates' },
]

/** `draft: true` marks an answer written for the redesign (not on the live site). */
export type Faq = { q: string; a: string; draft?: boolean }

/** Homepage FAQ — verbatim from konnectrealty.com. */
export const homeFaqs: Faq[] = [
  {
    q: 'What does a property management company in Chennai do?',
    a: 'A property management company in Chennai handles the day-to-day responsibilities of managing rental properties on behalf of owners. Services typically include tenant sourcing, rent collection, property inspections, maintenance coordination, legal documentation, and regular updates to owners. Professional property management services in Chennai help property owners earn steady rental income while keeping their property well maintained.',
  },
  {
    q: 'How can I manage my property in Chennai if I live abroad or in another city?',
    // The live site repeats the previous answer here, so this one is new.
    a: 'Appoint a trusted local property manager to act on your behalf. Konnect Realty handles tenant placement, rent collection, inspections, repairs and documentation, and keeps you informed with photo reports and regular updates, so you can own property in Chennai without needing to be there.',
    draft: true,
  },
  {
    q: 'Is hiring property management services in Chennai worth it?',
    a: 'Yes. Hiring property management services in Chennai helps property owners save time, avoid tenant-related stress, and maintain their property professionally. With expert tenant screening, timely rent collection, and regular maintenance checks, property managers help maximize rental income and protect the long-term value of the property.',
  },
  {
    q: 'How do property managers find reliable tenants in Chennai?',
    a: 'Professional property managers in Chennai use verified rental portals, local networks, and tenant screening processes to find reliable tenants. This includes background verification, employment checks, rental history review, and proper lease agreements to ensure responsible tenants occupy the property.',
  },
  {
    q: 'How much rent can I earn from my property in Chennai?',
    a: 'Rental income in Chennai depends on the property location, size, amenities, and current market demand. Experienced property management companies in Chennai analyze local rental trends, comparable listings, and market demand to determine the best rental price and maximize rental returns for property owners.',
  },
  {
    q: 'What are the benefits of professional property management in Chennai?',
    a: 'Professional property management in Chennai offers several benefits including tenant management, rent collection, regular property inspections, maintenance supervision, and legal documentation support. These services help property owners maintain their property efficiently while ensuring consistent rental income.',
  },
  {
    q: 'Why choose Konnect Realty for property management in Chennai?',
    a: 'Konnect Realty provides reliable property management services in Chennai designed for homeowners, investors, and NRIs. With structured processes for tenant screening, property maintenance, rent collection, and regular reporting, Konnect Realty ensures stress-free property ownership and professional management for residential and investment properties.',
  },
]

/** /faqs/ page — verbatim from konnectrealty.com/faqs/. */
export const generalFaqs: Faq[] = [
  {
    q: 'What services does Konnect Realty provide as a property management company?',
    a: 'Konnect Realty provides full-service property management and real estate solutions, including residential and commercial property sales, rental property management, tenant placement, lease administration, and real estate investment advisory. We help landlords, investors, buyers, and sellers simplify property transactions and maximize ROI.',
  },
  {
    q: 'How does Konnect Realty’s rental property management service work?',
    a: 'Our rental property management services cover everything from tenant background checks, rent collection, property maintenance, and lease renewals to legal compliance. This ensures your rental property generates consistent income with fewer vacancies and hassle-free operations.',
  },
  {
    q: 'Does Konnect Realty help with buying and selling homes?',
    a: 'Yes. We assist homebuyers, sellers, and investors in buying and selling residential and commercial properties. Our team provides accurate property valuations, market insights, and negotiation support to help you get the best price for your home or investment property.',
  },
  {
    q: 'Can Konnect Realty manage both residential and commercial properties?',
    a: 'Absolutely. We offer residential property management services for apartments, villas, gated communities, and homes, as well as commercial property management solutions for offices, retail shops, and industrial spaces.',
  },
  {
    q: 'How does Konnect Realty screen tenants for rental properties?',
    a: 'We use a comprehensive tenant screening process, including employment verification, credit checks, rental history review, and background checks. This ensures your property is rented to reliable tenants who pay on time and maintain the property well.',
  },
  {
    q: 'What are the benefits of hiring Konnect Realty as your property manager?',
    a: 'Hiring Konnect Realty means stress-free property ownership. Benefits include higher rental income, reduced vacancies, 24/7 tenant support, legal compliance, and professional maintenance coordination. Our goal is to maximize your property’s value and return on investment.',
  },
  {
    q: 'How much does Konnect Realty charge for property management services?',
    a: 'Our property management fees are affordable and depend on the property type, location, and services required. We offer customized property management packages designed to fit landlord needs while ensuring cost-effectiveness.',
  },
  {
    q: 'Does Konnect Realty help with real estate investments?',
    a: 'Yes. Our experts guide investors in identifying profitable real estate opportunities, from high-yield rental properties to commercial real estate investments. We provide detailed market analysis and ROI projections to help you make informed decisions.',
  },
  {
    q: 'Can I switch my property management to Konnect Realty if I already have tenants?',
    a: 'Yes. You can easily transfer your property to us. Konnect Realty ensures a smooth transition of property management, even if tenants are already in place. We handle tenant communication and take over ongoing operations without disruptions.',
  },
  {
    q: 'Why is Konnect Realty the best real estate services company to work with?',
    a: 'Konnect Realty stands out because of our local real estate expertise, transparent communication, reliable property management solutions, and personalized service. Whether you’re a landlord, tenant, buyer, or investor, we provide end-to-end real estate services that deliver results.',
  },
]

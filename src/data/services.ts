import type { AssetKey } from './assets'
import type { Faq } from './faqs'

export type Service = {
  slug: string
  /** Same URL as the current WordPress page (keeps Google rankings). */
  path: string
  name: string
  shortName: string
  /** One word shown huge in the homepage services list. */
  word: string
  seoTitle: string
  heroLead: string
  summary: string
  image: AssetKey
  /** 3D isometric render from the old site, used in interactive sections. */
  render: AssetKey
  intro: string[]
  offerLead: string
  offerings: { title: string; text: string }[]
  steps: { title: string; text: string }[]
  cta: { title: string; text: string }
  closing: { title: string; text: string }
  faqs: Faq[]
}

/** Content: verbatim from the four service pages on konnectrealty.com unless marked. */
export const services: Service[] = [
  {
    slug: 'property-management',
    path: '/property-management-services-in-chennai/',
    name: 'Property Management Services',
    shortName: 'Property Management',
    word: 'Manage',
    seoTitle: 'Property & Tenant Management in Chennai | Konnect Realty',
    heroLead: 'End-to-End Property Management Services in Chennai, Executed with Precision and Ease',
    summary:
      'Konnect property management services in Chennai ensure hassle-free tenant placement, rent collection, and maintenance maximizing returns with ease.',
    image: 'svcPropertyManagement',
    render: 'isoHouse',
    intro: [
      'Owning a property in Chennai should be rewarding—not time-consuming. At Konnect, we provide professional property management services tailored for today’s homeowners, NRIs, and investors. From finding quality tenants to handling rent, maintenance, and legal documentation, we manage your property like it’s our own—with consistency, care, and complete transparency.',
      'Whether you’re across town or across the globe, our team ensures your asset is secure, income-generating, and always in good hands.',
    ],
    offerLead:
      'We deliver structured, tech-enabled management with a personal approach—designed for reliability, protection, and peace of mind.',
    offerings: [
      { title: 'Tenant Search & Screening', text: 'Verified background checks and filtering to ensure occupancy by trusted, responsible tenants.' },
      { title: 'Rent Collection & Owner Reporting', text: 'Monthly rent follow-ups, collections, and digital reporting for effortless financial tracking.' },
      { title: 'Lease & Agreement Management', text: 'Drafting, executing, and managing rental agreements that comply with local Chennai regulations.' },
      { title: 'Regular Property Inspections', text: 'Scheduled walkthroughs with detailed reports and visual documentation to protect long-term value.' },
    ],
    steps: [
      { title: 'Site Assessment & Onboarding', text: 'We inspect your property, document key details, and align on your goals and rental expectations.' },
      { title: 'Marketing & Tenant Placement', text: 'Listings across top Chennai property portals, managed showings, and complete tenant vetting.' },
      { title: 'Lease Execution & Occupancy Management', text: 'Legally compliant agreements, tenant onboarding, and full move-in support.' },
      { title: 'Ongoing Oversight & Support', text: 'Rent collection, repairs, inspections, and updates—handled end-to-end by our in-house team.' },
    ],
    cta: {
      title: 'Ready to Maximize Your Rental Income with Zero Stress?',
      text: 'Let Konnect manage the details, while you enjoy consistent returns and full confidence in your investment.',
    },
    closing: {
      title: 'Looking for Professional Property Management in Chennai?',
      text: 'Konnect Realty provides trusted, end-to-end property management services for NRIs, investors, and homeowners across Chennai. Our solutions are built for reliability, compliance, and long-term property value—whether you’re managing a single unit or an entire portfolio.',
    },
    faqs: [
      { q: 'What is included in your property management services in Chennai?', a: 'Our services cover tenant search, property listing on top Chennai rental portals, rent collection, property inspections, maintenance, and legal agreements, ensuring stress-free property management in Chennai for homeowners and NRIs.' },
      { q: 'Can you manage my Chennai property while I’m living abroad or in another city?', a: 'Yes. We specialize in NRI property management in Chennai, offering remote monitoring, tenant handling, and digital monthly reports—so you can enjoy steady rental income with complete peace of mind.' },
      { q: 'How do you find reliable tenants for my property in Chennai?', a: 'We conduct thorough tenant verification, background checks, and employment confirmation, ensuring only responsible tenants rent your Chennai property.' },
      { q: 'Do you also manage vacant properties in Chennai?', a: 'Absolutely. We handle vacant home upkeep, periodic cleaning, security checks, and property inspections to keep your property safe, well-maintained, and ready for occupancy or resale.' },
    ],
  },
  {
    slug: 'real-estate',
    path: '/real-estate-services-in-chennai/',
    name: 'Real Estate Services',
    shortName: 'Real Estate',
    word: 'Buy & Sell',
    seoTitle: 'Buy, Sell & Rent Properties in Chennai | Konnect Realty',
    heroLead: 'Professional Real Estate Services in Chennai, Guided by Expertise and Market Clarity',
    summary:
      'Konnect real estate services in Chennai help Homeowners and NRIs with property resale, buying support, and investment guidance delivering smooth, reliable transactions.',
    image: 'svcRealEstate',
    render: 'isoApartment',
    intro: [
      'Navigating the real estate market requires more than listings and paperwork—it demands local insight, transparent processes, and strategic decision-making. At Konnect, we offer end-to-end real estate services in Chennai for buyers, sellers, landlords, and investors. Whether you’re looking to purchase your first home, sell an existing asset, or build a rental portfolio, our experienced team ensures every transaction is smooth, informed, and aligned with your goals.',
      'With a strong presence across Chennai’s residential and investment corridors, we help you make the right property moves—backed by research, negotiation support, and hands-on coordination.',
    ],
    offerLead: 'We bring together real-time market data, legal clarity, and personalized service to simplify property transactions.',
    offerings: [
      { title: 'Property Buying & Investment Advisory', text: 'Expert guidance in identifying high-potential residential and commercial properties based on budget, location, and long-term value.' },
      { title: 'Legal Documentation & Due Diligence', text: 'End-to-end assistance with sale agreements, registration, encumbrance checks, title verification, and compliance.' },
      { title: 'Property Selling & Lead Management', text: 'Targeted marketing, qualified buyer screening, and negotiation support to close deals efficiently and profitably.' },
      { title: 'NRI Support & Remote Coordination', text: 'Seamless virtual assistance for NRIs and non-local clients, including property scouting, documentation, and closing logistics.' },
    ],
    steps: [
      { title: 'Consultation & Requirement Mapping', text: 'We understand your buying/selling needs, budget, location preference, and timeline to align the right strategy.' },
      { title: 'Property Discovery & Shortlisting', text: 'Based on your criteria, we recommend verified listings, schedule site visits, and handle coordination.' },
      { title: 'Negotiation & Legal Assistance', text: 'We guide you through the offer, documentation, due diligence, and negotiation process to ensure clarity and protection.' },
      { title: 'Transaction Closure & Post-Sale Support', text: 'Final registration, loan coordination (if needed), and support with handover, rentals, or next steps.' },
    ],
    cta: {
      title: 'Looking to Buy, Sell, or Invest in Property in Chennai?',
      text: 'Let Konnect guide your real estate journey with clarity, experience, and end-to-end support.',
    },
    closing: {
      title: 'Complete Real Estate Services in Chennai for Buyers, Sellers, and Investors',
      text: 'Konnect Realty offers trusted real estate solutions backed by market research, legal expertise, and hands-on coordination. Whether you’re investing, relocating, or selling—our team ensures your property decisions are informed and worry-free.',
    },
    faqs: [
      { q: 'Can Konnect Realty help me buy or sell property in Chennai?', a: 'Yes. We provide end-to-end real estate services in Chennai, including property scouting, buyer/seller matching, market analysis, legal documentation, and negotiations, ensuring a smooth transaction.' },
      { q: 'Do you offer real estate investment advisory in Chennai?', a: 'Absolutely. We help clients identify high-growth areas, evaluate ROI potential, and select prime residential or commercial properties in Chennai for long-term value.' },
      { q: 'Can you assist NRIs with property deals in Chennai remotely?', a: 'Yes. Our real estate agency in Chennai offers virtual tours, online documentation, and secure remote coordination, making buying or selling property easy for NRIs.' },
      { q: 'Do you assist with home loans and registration formalities in Chennai?', a: 'Definitely. We work with leading banks and legal experts in Chennai to help you secure home loans, complete registrations, and ensure legal compliance.' },
      { q: 'How do real estate services in Chennai help buyers find the right property?', a: 'Professional real estate services in Chennai help buyers identify properties that match their budget, location preference, and investment goals. Real estate experts conduct market research, shortlist verified properties, arrange site visits, and assist with negotiations, making property buying in Chennai smooth and secure.' },
      { q: 'Do real estate companies in Chennai verify property documents before purchase?', a: 'Yes. A trusted real estate company in Chennai performs essential document verification including title checks, Encumbrance Certificate (EC), ownership records, and approval status. This ensures buyers invest in legally clear and dispute-free real estate properties in Chennai.' },
      { q: 'Can real estate consultants help sell my property faster in Chennai?', a: 'Absolutely. Experienced real estate consultants in Chennai use professional property marketing, buyer networks, and digital property listings to attract serious buyers. With the right pricing strategy and negotiations, property selling services in Chennai help owners close deals faster and at better market value.' },
      { q: 'Do you assist first-time property buyers in Chennai?', a: 'Yes. Our real estate services in Chennai guide first-time homebuyers through every stage, including property selection, site visits, legal verification, loan assistance, and registration. This step-by-step support ensures a confident and well-informed home buying experience in Chennai.' },
      { q: 'Can you help identify high-growth areas for real estate investment in Chennai?', a: 'Yes. Our team analyzes infrastructure development, rental demand, and property appreciation trends to identify promising real estate investment opportunities in Chennai. This helps investors choose locations with strong future growth and higher return on property investment.' },
      { q: 'Do real estate agents in Chennai assist with property registration and legal formalities?', a: 'Yes. Professional real estate agents in Chennai coordinate with legal experts, banks, and registration offices to manage documentation, property registration, and compliance requirements. This ensures a smooth and legally secure property transaction in Chennai for buyers and sellers.' },
    ],
  },
  {
    slug: 'interiors',
    path: '/interiors-and-furnishing-services/',
    name: 'Interiors & Renovation Services',
    shortName: 'Interiors & Renovation',
    word: 'Design',
    seoTitle: 'Interior Design & Renovation Services in Chennai | Konnect Realty',
    heroLead: 'Custom Interior and Renovation Solutions in Chennai, Designed with Functionality and Style in Mind',
    summary:
      'Konnect offers interior design and renovation services in Chennai, transforming properties into functional, stylish spaces that attract tenants and buyers.',
    image: 'svcInteriors',
    render: 'isoInterior',
    intro: [
      'The way a space looks and feels plays a critical role in its value, usability, and impression. At Konnect, we offer turnkey interior and renovation services in Chennai—blending aesthetics with practical design to bring your vision to life. From space planning and material sourcing to execution and final styling, we create functional, modern interiors that reflect your taste and enhance your property’s appeal.',
      'Whether it’s a rental home, a personal residence, or a commercial space, our experienced team ensures a smooth, fully-managed design journey with quality finishes and zero delays.',
    ],
    offerLead: 'Our solutions are tailored to match your budget, style, and functional goals—without compromising on craftsmanship or timelines.',
    offerings: [
      { title: 'Space Planning & Concept Design', text: 'Smart layout optimization and custom design concepts based on utility, lighting, and flow.' },
      { title: 'Living & Bedroom Furnishing', text: 'Sofas, beds, tables, curtains, and décor—all sourced, styled, and arranged for immediate move-in readiness.' },
      { title: 'Modular Kitchens & Wardrobes', text: 'Precision-built, space-saving installations using high-quality materials and modern fittings.' },
      { title: 'Electrical, Plumbing & Painting Works', text: 'All MEP work and finishes handled in sync with the interior scope—no external coordination required.' },
    ],
    steps: [
      { title: 'Consultation & Design Brief', text: 'We understand your vision, needs, and budget before preparing layout options and style boards.' },
      { title: 'Quotation & Material Finalization', text: 'A clear breakdown of costs is shared, along with curated material selections and finish options.' },
      { title: 'Execution & Quality Checks', text: 'Our team carries out the work in defined stages, with site supervision and milestone-based updates.' },
      { title: 'Final Styling & Handover', text: 'Furniture placement, décor setup, and last-mile detailing—completed and handed over ready to use.' },
    ],
    cta: {
      title: 'Ready to Transform Your Space with a Personal Touch?',
      text: 'We bring practical design, quality craftsmanship, and hassle-free execution—all under one roof.',
    },
    closing: {
      title: 'Turnkey Interior & Furnishing Services in Chennai, Backed by Execution Excellence',
      text: 'Konnect Realty provides fully managed interior and furnishing solutions for homeowners, investors, and developers across Chennai. Our integrated approach ensures your space is functional, stylish, and delivered on time.',
    },
    faqs: [
      { q: 'Do you provide full-service interior design and furnishing in Chennai?', a: 'Yes. We handle space planning, modular kitchens, wardrobes, furniture sourcing, décor, lighting, electrical and painting work, offering turnkey interiors in Chennai from concept to completion.' },
      { q: 'Can you furnish my rental apartment quickly to attract tenants?', a: 'Absolutely. We offer budget-friendly furnishing packages in Chennai that make properties move-in ready, helping landlords get higher rental income and faster occupancy.' },
      { q: 'Do you manage vendor coordination and material sourcing for interiors?', a: 'Yes. We source quality materials, handle contractors, and supervise the entire project, ensuring timely and cost-efficient interiors for your Chennai property.' },
      { q: 'How long does a typical interior project take in Chennai?', a: 'Depending on the scope, most projects are completed within agreed timelines, thanks to our structured planning, on-site supervision, and fast turnaround.' },
      { q: 'How much do interior design services in Chennai typically cost?', a: 'The cost of interior design services in Chennai depends on factors such as property size, design style, materials used, and furnishing requirements. Many homeowners choose customized interior packages that include modular kitchens, wardrobes, lighting, and furniture to create functional and aesthetically pleasing home interiors in Chennai.' },
      { q: 'Do interior designers in Chennai provide modular kitchen and wardrobe solutions?', a: 'Yes. Professional interior designers in Chennai offer modular kitchen designs, custom wardrobes, storage solutions, and space optimization for apartments and independent houses. These tailored home interior solutions in Chennai improve functionality while enhancing the overall design of the property.' },
      { q: 'Can you design interiors for rental apartments in Chennai?', a: 'Absolutely. Many property owners use interior design services in Chennai to furnish rental apartments with essential furniture, appliances, and décor. Well-designed rental apartment interiors in Chennai help attract quality tenants, improve property appeal, and increase rental value.' },
      { q: 'How long does it take to complete interior design work in Chennai?', a: 'The timeline for interior design projects in Chennai varies depending on the scope of work, materials, and customization required. Smaller furnishing projects may take a few weeks, while full home interior design in Chennai involving modular installations, furniture, and décor may take longer.' },
      { q: 'Do interior design companies in Chennai handle turnkey interior projects?', a: 'Yes. Many interior design companies in Chennai offer turnkey interior solutions that include design planning, material sourcing, contractor coordination, installation, and final finishing. This ensures that homeowners receive complete end-to-end interior design services in Chennai without managing multiple vendors.' },
      { q: 'Why should homeowners hire professional interior design services in Chennai?', a: 'Hiring professional interior design services in Chennai helps homeowners create well-planned living spaces that combine aesthetics, comfort, and functionality. Experienced interior designers in Chennai understand space planning, material selection, and modern design trends, ensuring beautiful and practical interiors for apartments and homes.' },
    ],
  },
  {
    slug: 'plot-farm',
    path: '/plot-farm-maintenance-service/',
    name: 'Plot and Farm Maintenance Services',
    shortName: 'Plot & Farm Maintenance',
    word: 'Protect',
    seoTitle: 'Plot & Farmland Maintenance in Chennai | Konnect Realty',
    heroLead: 'Comprehensive Plot and Farm Maintenance in Chennai, Managed for Protection and Long-Term Value',
    summary:
      'Scheduled visits, land clearing, fencing and GPS-tagged reports that keep your vacant plot or farmland secure, clean and investment-ready.',
    image: 'svcPlotFarm',
    render: 'isoVilla',
    // DRAFT: the live page repeats the Real Estate intro here, so this text is new.
    intro: [
      'A vacant plot or farmland is a long-term investment, but left unattended it is exposed to encroachment, overgrowth, illegal dumping and boundary disputes. At Konnect, we offer structured plot and farm maintenance in Chennai and its suburbs, so your land stays protected and its value keeps growing.',
      'From the first site verification to every scheduled visit after, our team keeps your land clean, fenced and documented, with GPS-tagged photos and condition reports you can check from anywhere in the world.',
    ],
    offerLead: 'Our maintenance plans combine scheduled visits, visual documentation, and proactive land care tailored to your property.',
    offerings: [
      { title: 'Land Cleaning & Bush Removal', text: 'Routine clearance of wild vegetation, debris, and undergrowth to keep your land tidy and visible.' },
      { title: 'Encroachment Checks & Site Monitoring', text: 'Regular inspections with GPS-tagged photos/videos to ensure your land remains safe and untouched.' },
      { title: 'Fencing Installation & Repairs', text: 'Secure your property boundaries with new fencing or fix existing structures to prevent unauthorized access.' },
      { title: 'Reporting & Owner Updates', text: 'Every visit includes a maintenance log and condition report sent directly to you for full transparency.' },
    ],
    steps: [
      { title: 'Site Verification & Assessment', text: 'We visit the plot, record its condition, and map out a custom maintenance plan based on size and needs.' },
      { title: 'Initial Clean-Up & Protection Setup', text: 'Land clearing, basic fencing (if required), and installation of any signage for legal protection.' },
      { title: 'Scheduled Maintenance Visits', text: 'Monthly/quarterly inspections with bush removal, repairs, and encroachment checks.' },
      { title: 'Ongoing Monitoring & Reporting', text: 'Condition updates, photo logs, and alerts shared via email or WhatsApp to keep you informed from anywhere.' },
    ],
    cta: {
      title: 'Want to Protect Your Plot Without Being On-Site?',
      text: 'Let Konnect keep your land secure, clean, and investment-ready all year round.',
    },
    closing: {
      title: 'Trusted Plot and Farm Maintenance Services Across Chennai and Surrounding Areas',
      text: 'Konnect Realty helps landowners maintain plots, farmland, and vacant real estate with proactive, reliable care. Our services are trusted by NRIs, investors, and developers seeking long-term land protection and value preservation.',
    },
    faqs: [
      { q: 'How do you protect my vacant plot or farmland in Chennai from encroachment?', a: 'We offer regular site visits, fencing installation, boundary checks, and encroachment monitoring, keeping your land in Chennai safe from unauthorized occupation.' },
      { q: 'Do you provide land cleaning and bush removal services for plots in Chennai?', a: 'Yes. Our plot maintenance services in Chennai include clearing weeds, removing debris, and keeping the land neat and accessible year-round. We also offer fencing services when required.' },
      { q: 'Can you provide updates on my land if I’m an NRI or live outside Chennai?', a: 'Absolutely. We share GPS-tagged photos, video walkthroughs, and detailed reports after every visit, giving you complete visibility of your Chennai property remotely.' },
      { q: 'Can you help with documentation and legal checks for my plot in Chennai?', a: 'Yes. Along with regular maintenance, we assist with essential documentation like annual Encumbrance Certificates (EC) and coordinate with legal experts for boundary verification or related requirements, ensuring your property records remain accurate and up to date.' },
      { q: 'What are plot maintenance services in Chennai?', a: 'Plot maintenance services in Chennai include regular site inspections, land cleaning, vegetation control, fencing support, and security monitoring to ensure that vacant land remains protected and well maintained. These services are especially useful for property owners who cannot frequently visit their plots or farmland.' },
      { q: 'How often should vacant plots be inspected in Chennai?', a: 'Vacant plots in Chennai should ideally be inspected at regular intervals to prevent encroachment, illegal dumping, or vegetation overgrowth. Professional plot maintenance services in Chennai conduct scheduled site visits, provide photographic updates, and ensure the land remains secure and properly maintained.' },
      { q: 'Do plot maintenance companies in Chennai provide fencing and boundary protection?', a: 'Yes. Many plot maintenance companies in Chennai assist with fencing installation, boundary marking, and periodic boundary inspections. These services help landowners protect their investment and prevent unauthorized access or encroachment on their property.' },
      { q: 'Can farmland maintenance services help maintain agricultural land in Chennai?', a: 'Yes. Farmland maintenance services in Chennai include land clearing, weed removal, periodic monitoring, and property upkeep to keep agricultural land usable and secure. Regular maintenance ensures the land remains in good condition for farming, leasing, or future development.' },
      { q: 'How do landowners monitor their plot remotely in Chennai?', a: 'With professional vacant plot maintenance services in Chennai, landowners receive regular updates including photos, videos, and inspection reports. This allows property owners, especially NRIs and outstation investors to track the condition of their land without visiting the site frequently.' },
      { q: 'Why is professional plot maintenance important for landowners in Chennai?', a: 'Professional plot maintenance services in Chennai help protect land from encroachment, maintain property boundaries, and keep the site clean and accessible. Regular monitoring and upkeep preserve the value of the property and ensure the land remains ready for resale, construction, or investment purposes.' },
    ],
  },
]

export const getServiceByPath = (path: string) => {
  const normalized = path.endsWith('/') ? path : `${path}/`
  return services.find((s) => s.path === normalized)
}

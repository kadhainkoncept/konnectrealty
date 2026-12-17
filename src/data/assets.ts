/**
 * Image manifest — the single source of truth for every image on the site.
 *
 * Drop a file at `public<src>` and it appears automatically. Until then the
 * <Img> component renders a labelled placeholder (filename + size).
 *
 * `prompt` is the text to paste into ChatGPT/DALL·E. `source: 'client'` means
 * the image must be a real photo/logo from Konnect Realty, not AI-generated.
 */
export type Asset = {
  src: string
  width: number
  height: number
  alt: string
  transparent?: boolean
  source?: 'ai' | 'client'
  prompt?: string
}

const STYLE =
  'Photorealistic architectural photography, natural light, warm and premium mood, shot on a full-frame camera, no text, no watermarks, no logos.'

export const assets = {
  /* ------------------------------ Brand ------------------------------ */
  favicon: {
    src: '/images/brand/favicon.png',
    width: 512,
    height: 512,
    alt: '',
    source: 'client',
    prompt: 'Square icon from your logo (e.g. the "K" mark on the brand colour), 512×512 PNG.',
  },
  ogImage: {
    src: '/images/brand/og-image.jpg',
    width: 1200,
    height: 630,
    alt: 'Konnect Realty, property management in Chennai',
    source: 'client',
    prompt:
      'Link preview for WhatsApp/Facebook/LinkedIn: hero-house.png on the hero sky with the KONNECT wordmark and "Property Management in Chennai", 1200×630 (make in Canva/Figma once the hero images exist).',
  },

  /* ---------------------- Home hero (layered parallax) ---------------------- */
  heroSky: {
    src: '/images/hero/hero-sky.jpg',
    width: 1600,
    height: 1067,
    alt: '',
    prompt: `Wide panoramic sky at golden hour over a calm South Indian coastal city (Chennai), soft peach and gold light fading to deep blue at the top, a faint low skyline silhouette along the very bottom edge, lots of empty sky for headline text, 16:10. ${STYLE}`,
  },
  heroHouse: {
    src: '/images/hero/hero-house.webp',
    width: 1536,
    height: 1024,
    alt: 'Modern Chennai home managed by Konnect Realty',
    transparent: true,
    prompt: `A contemporary two-storey Chennai villa with white walls, warm teak wood accents, flat roof, large glass windows glowing warmly, a coconut palm and tropical garden, front three-quarter view, isolated cut-out on a fully TRANSPARENT background (PNG, no ground plane, no shadow box), 5:3. ${STYLE}`,
  },
  heroCloudA: {
    src: '/images/hero/cloud-a.webp',
    width: 1536,
    height: 1024,
    alt: '',
    transparent: true,
    prompt:
      'A single soft, fluffy white cumulus cloud lit by warm golden-hour light, isolated on a fully TRANSPARENT background (PNG), wide 7:3, realistic, soft edges, no sky colour.',
  },
  heroCloudB: {
    src: '/images/hero/cloud-b.webp',
    width: 1600,
    height: 800,
    alt: '',
    transparent: true,
    prompt:
      'A small wispy white cloud with gentle peach highlights, isolated on a fully TRANSPARENT background (PNG), 2:1, realistic, soft feathered edges.',
  },

  heroFog: {
    src: '/images/hero/fog.webp',
    width: 1536,
    height: 1024,
    alt: '',
    transparent: true,
    prompt:
      'A soft bank of white mist / low fog, dense and bright at the bottom, fading to fully transparent at the top and sides, isolated on a fully TRANSPARENT background (PNG), 16:11, realistic volumetric haze.',
  },

  /* ------------------------------- Home ------------------------------- */
  introOwners: {
    src: '/images/home/intro-owners.webp',
    width: 1024,
    height: 1280,
    alt: 'Property owner receiving keys from a Konnect Realty manager',
    prompt: `Indian property manager in smart-casual attire handing apartment keys to a smiling Indian couple at the doorway of a bright modern Chennai apartment, candid moment, portrait 4:5. ${STYLE}`,
  },
  introInspection: {
    src: '/images/home/intro-inspection.webp',
    width: 1024,
    height: 1280,
    alt: 'Property inspection in progress',
    prompt: `Indian property inspector with a tablet checking a freshly painted living room in a Chennai apartment, daylight from balcony, portrait 4:5. ${STYLE}`,
  },
  introInterior: {
    src: '/images/home/intro-interior.webp',
    width: 1024,
    height: 1280,
    alt: 'Furnished living room by Konnect Interiors',
    prompt: `Elegant contemporary Indian living room, warm wood, beige linen sofa, brass accents, indoor plants, soft afternoon light, portrait 4:5. ${STYLE}`,
  },
  introPlot: {
    src: '/images/home/intro-plot.webp',
    width: 1024,
    height: 1280,
    alt: 'Fenced and maintained plot near Chennai',
    prompt: `A neatly cleared and fenced vacant land plot on the outskirts of Chennai with coconut palms, red-earth soil, new boundary fence posts, early morning light, portrait 4:5. ${STYLE}`,
  },
  testimonialPhoto: {
    src: '/images/home/testimonial.webp',
    width: 1254,
    height: 1176,
    alt: 'Happy homeowners with their Konnect property manager',
    prompt: `Smiling Indian couple in their 50s on a video call on a tablet in a bright living room, looking relaxed, warm natural light, candid lifestyle photo, 16:15. ${STYLE}`,
  },
  closingBg: {
    src: '/images/cta/closing-bg.webp',
    width: 1536,
    height: 864,
    alt: '',
    prompt: `Happy multigenerational Indian family relaxing together on a sofa in a warm, modern Chennai living room at golden hour, laughing, candid, wide 16:9, composition with calm space in the centre for white text overlay. ${STYLE}`,
  },

  /* ----------------------------- Services ----------------------------- */
  svcPropertyManagement: {
    src: '/images/services/property-management.webp',
    width: 1536,
    height: 1024,
    alt: 'Well-maintained rental apartment building in Chennai',
    prompt: `Modern mid-rise residential apartment building in Chennai with balconies and greenery, clean facade, bright sunny day, eye-level view, 3:2. ${STYLE}`,
  },
  svcRealEstate: {
    src: '/images/services/real-estate.webp',
    width: 1536,
    height: 1024,
    alt: 'Buyers viewing a home with a Konnect Realty advisor',
    prompt: `Indian real estate advisor showing a spacious modern apartment to a young Indian family, large windows with city view, natural light, 3:2. ${STYLE}`,
  },
  svcInteriors: {
    src: '/images/services/interiors.webp',
    width: 1536,
    height: 1024,
    alt: 'Modular kitchen and dining interior',
    prompt: `Premium Indian modular kitchen with matte sage cabinets, quartz counter, wooden dining table, pendant lights, warm evening light, 3:2. ${STYLE}`,
  },
  svcPlotFarm: {
    src: '/images/services/plot-farm.webp',
    width: 1536,
    height: 1024,
    alt: 'Maintained farmland near Chennai',
    prompt: `Lush green farmland near Chennai with coconut grove, a clean dirt access path and new fencing, soft golden morning light, wide 3:2. ${STYLE}`,
  },

  /* ------------------------------- About ------------------------------- */
  aboutHero: {
    src: '/images/about/about-hero.webp',
    width: 1536,
    height: 864,
    alt: '',
    prompt: `Quiet leafy residential street in Adyar, Chennai, with independent houses and apartment buildings, morning sun filtering through trees, 16:9, room for overlay text. ${STYLE}`,
  },
  aboutTeam: {
    src: '/images/about/walkthrough.webp',
    width: 1024,
    height: 1280,
    alt: 'Property manager walking through a freshly cleaned apartment',
    source: 'client',
    prompt: 'Best: a real photo of your team or office. (AI fallback: Indian property management team of four in a bright modern office, smiling, portrait 4:5.)',
  },
  aboutDetail: {
    src: '/images/about/detail.webp',
    width: 1024,
    height: 1280,
    alt: 'Property manager inspecting a balcony',
    prompt: `Close-up of a property manager's hands holding a checklist clipboard on a sunny balcony overlooking Chennai rooftops, 4:3. ${STYLE}`,
  },

  /* --------------------------- Contact / misc -------------------------- */
  contactOffice: {
    src: '/images/contact/office.webp',
    width: 1536,
    height: 864,
    alt: 'Bright office reception',
    source: 'client',
    prompt: 'Real photo of your Adyar office exterior or reception. (AI fallback: warm modern reception with wooden reception desk and plants, portrait 4:5.)',
  },

  /* ----------------------------- Projects ----------------------------- */
  projSeelaMart: { src: '/images/projects/seela-mart.webp', width: 1536, height: 1024, alt: 'Illustration of a supermarket and fitness studio building', source: 'ai', prompt: 'AI illustration (ChatGPT). Replace with a real photo of the project when available.' },
  projMarieClaire: { src: '/images/projects/marie-claire.webp', width: 1536, height: 1024, alt: 'Illustration of a premium salon interior', source: 'ai', prompt: 'AI illustration (ChatGPT). Replace with a real photo of the project when available.' },
  projFika: { src: '/images/projects/fika.webp', width: 1536, height: 1024, alt: 'Illustration of a café interior', source: 'ai', prompt: 'AI illustration (ChatGPT). Replace with a real photo of the project when available.' },
  projBhavyam: { src: '/images/projects/bhavyam.webp', width: 1536, height: 1024, alt: 'Illustration of a South Indian restaurant dining hall', source: 'ai', prompt: 'AI illustration (ChatGPT). Replace with a real photo of the project when available.' },

  /* ------------------- 3D isometric renders ------------------- */
  // iso-house is from konnectrealty.com; the other four were regenerated in ChatGPT at
  // ~1250px from the old site’s renders (same look, sharper, true transparency).
  isoHouse: {
    src: '/images/3d/iso-house.webp',
    width: 1080,
    height: 704,
    alt: 'Isometric 3D model of a modern managed home',
    transparent: true,
    source: 'client',
    prompt: 'From the current site (123456a.png).',
  },
  isoApartment: {
    src: '/images/3d/iso-apartment.webp',
    width: 1233,
    height: 1182,
    alt: 'Isometric 3D model of an apartment building',
    transparent: true,
    source: 'ai',
    prompt: 'Regenerated in ChatGPT from the current site’s konnect-realty-3.png.',
  },
  isoInterior: {
    src: '/images/3d/iso-interior.webp',
    width: 1135,
    height: 1244,
    alt: 'Isometric 3D cut-away of a furnished living room',
    transparent: true,
    source: 'ai',
    prompt: 'Regenerated in ChatGPT from the current site’s konnect-realty-1.png.',
  },
  isoNri: {
    src: '/images/3d/iso-nri.webp',
    width: 1217,
    height: 1064,
    alt: 'NRI owner checking his Chennai home on a tablet',
    transparent: true,
    source: 'ai',
    prompt: 'Regenerated in ChatGPT from the current site’s replace_the_house_in-removebg-preview.png.',
  },
  isoVilla: {
    src: '/images/3d/iso-villa.webp',
    width: 1250,
    height: 1035,
    alt: 'Isometric 3D model of a villa with a garden',
    transparent: true,
    source: 'ai',
    prompt:
      'Regenerated in ChatGPT from the old site’s villa render. Hotspot positions in HomeShowcase.tsx are tied to this image: re-place them if it changes.',
  },

  /* ---------------- Pop-out renders (rise out of a box, see PopFrame) ---------------- */
  /* Made in ChatGPT with iso-nri as the style reference; tall subjects so they clear the box. */
  popCtaVilla: {
    src: '/images/pop/cta-villa.webp',
    width: 1230,
    height: 1246,
    alt: 'A Konnect Realty manager handing house keys to a family at the gate of a Chennai villa',
    transparent: true,
    source: 'ai',
    prompt: '3D render, same style as iso-nri: two-storey white Chennai villa, coconut palm, family of four receiving keys from a manager in a light blue shirt. Checkerboard removed locally.',
  },
  popContact: {
    src: '/images/pop/contact-call.webp',
    width: 1253,
    height: 1254,
    alt: 'A homeowner on a video call with a Konnect Realty manager on a giant phone',
    transparent: true,
    source: 'ai',
    prompt: '3D render, same style as iso-nri: giant upright phone showing a manager on a video call, woman with coffee, small white house and palm, chat bubbles.',
  },
  popFaq: {
    src: '/images/pop/faq-questions.webp',
    width: 1242,
    height: 1254,
    alt: 'A homeowner with questions and a Konnect Realty manager with the answers in a folder',
    transparent: true,
    source: 'ai',
    prompt: '3D render, same style as iso-nri: puzzled homeowner under three floating 3D question marks, manager pointing at a folder, white house and palm. Cropped at the bottom: shown flush on the box edge.',
  },
  popTeam: {
    src: '/images/pop/about-team.webp',
    width: 1122,
    height: 1402,
    alt: 'Three Konnect Realty property managers standing in front of an apartment building',
    transparent: true,
    source: 'ai',
    prompt: '3D render, same style as iso-nri, 4:5: four-storey white apartment block, three managers in light blue shirts with a tablet, clipboard and keys.',
  },

  /* ------------------------------- Blog ------------------------------- */
  /* Cover images from the posts on konnectrealty.com (text is part of the artwork). */
  blogFurnished: { src: '/images/blog/furnished-vs-unfurnished.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
  blogTenantScreening: { src: '/images/blog/tenant-screening.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
  blogTenantsLeave: { src: '/images/blog/tenants-leave.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
  blogPropertyTax: { src: '/images/blog/property-tax.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
  blogNriHomeowners: { src: '/images/blog/nri-homeowners.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
  blogPmGuide: { src: '/images/blog/pm-company-guide.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
  blogVacancy: { src: '/images/blog/rental-vacancy.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
  blogPmCharges: { src: '/images/blog/pm-charges.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
  blogVacantProperty: { src: '/images/blog/vacant-property.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
  blogTenantVacates: { src: '/images/blog/tenant-vacates.webp', width: 1280, height: 720, alt: '', source: 'client', prompt: 'Post cover from konnectrealty.com.' },
} satisfies Record<string, Asset>

export type AssetKey = keyof typeof assets

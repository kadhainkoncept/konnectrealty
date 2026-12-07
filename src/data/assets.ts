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
  logoLight: {
    src: '/images/brand/konnect-logo-white.png',
    width: 360,
    height: 96,
    alt: 'Konnect Realty',
    transparent: true,
    source: 'client',
    prompt: 'Your existing white logo (Konnect-Logo-W.png on the current site). Used in the footer; the text wordmark shows until it exists.',
  },
  logoDark: {
    src: '/images/brand/konnect-logo-dark.png',
    width: 360,
    height: 96,
    alt: 'Konnect Realty',
    transparent: true,
    source: 'client',
    prompt: 'Dark version of your logo for the header. The text wordmark shows until it exists.',
  },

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
    width: 2304,
    height: 1536,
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
    width: 1774,
    height: 887,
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
    src: '/images/home/intro-owners.jpg',
    width: 1200,
    height: 1500,
    alt: 'Property owner receiving keys from a Konnect Realty manager',
    prompt: `Indian property manager in smart-casual attire handing apartment keys to a smiling Indian couple at the doorway of a bright modern Chennai apartment, candid moment, portrait 4:5. ${STYLE}`,
  },
  introInspection: {
    src: '/images/home/intro-inspection.jpg',
    width: 1200,
    height: 1500,
    alt: 'Property inspection in progress',
    prompt: `Indian property inspector with a tablet checking a freshly painted living room in a Chennai apartment, daylight from balcony, portrait 4:5. ${STYLE}`,
  },
  introInterior: {
    src: '/images/home/intro-interior.jpg',
    width: 1200,
    height: 1500,
    alt: 'Furnished living room by Konnect Interiors',
    prompt: `Elegant contemporary Indian living room, warm wood, beige linen sofa, brass accents, indoor plants, soft afternoon light, portrait 4:5. ${STYLE}`,
  },
  introPlot: {
    src: '/images/home/intro-plot.jpg',
    width: 1200,
    height: 1500,
    alt: 'Fenced and maintained plot near Chennai',
    prompt: `A neatly cleared and fenced vacant land plot on the outskirts of Chennai with coconut palms, red-earth soil, new boundary fence posts, early morning light, portrait 4:5. ${STYLE}`,
  },
  testimonialPhoto: {
    src: '/images/home/testimonial.jpg',
    width: 1600,
    height: 1500,
    alt: 'Happy homeowners with their Konnect property manager',
    prompt: `Smiling Indian couple in their 50s on a video call on a tablet in a bright living room, looking relaxed, warm natural light, candid lifestyle photo, 16:15. ${STYLE}`,
  },
  closingBg: {
    src: '/images/cta/closing-bg.jpg',
    width: 2560,
    height: 1440,
    alt: '',
    prompt: `Happy multigenerational Indian family relaxing together on a sofa in a warm, modern Chennai living room at golden hour, laughing, candid, wide 16:9, composition with calm space in the centre for white text overlay. ${STYLE}`,
  },

  /* ----------------------------- Services ----------------------------- */
  svcPropertyManagement: {
    src: '/images/services/property-management.jpg',
    width: 2400,
    height: 1600,
    alt: 'Well-maintained rental apartment building in Chennai',
    prompt: `Modern mid-rise residential apartment building in Chennai with balconies and greenery, clean facade, bright sunny day, eye-level view, 3:2. ${STYLE}`,
  },
  svcRealEstate: {
    src: '/images/services/real-estate.jpg',
    width: 2400,
    height: 1600,
    alt: 'Buyers viewing a home with a Konnect Realty advisor',
    prompt: `Indian real estate advisor showing a spacious modern apartment to a young Indian family, large windows with city view, natural light, 3:2. ${STYLE}`,
  },
  svcInteriors: {
    src: '/images/services/interiors.jpg',
    width: 2400,
    height: 1600,
    alt: 'Modular kitchen and dining interior',
    prompt: `Premium Indian modular kitchen with matte sage cabinets, quartz counter, wooden dining table, pendant lights, warm evening light, 3:2. ${STYLE}`,
  },
  svcPlotFarm: {
    src: '/images/services/plot-farm.jpg',
    width: 2400,
    height: 1600,
    alt: 'Maintained farmland near Chennai',
    prompt: `Lush green farmland near Chennai with coconut grove, a clean dirt access path and new fencing, soft golden morning light, wide 3:2. ${STYLE}`,
  },

  /* ------------------------------- About ------------------------------- */
  aboutHero: {
    src: '/images/about/about-hero.jpg',
    width: 2560,
    height: 1440,
    alt: '',
    prompt: `Quiet leafy residential street in Adyar, Chennai, with independent houses and apartment buildings, morning sun filtering through trees, 16:9, room for overlay text. ${STYLE}`,
  },
  aboutTeam: {
    src: '/images/about/team.jpg',
    width: 1600,
    height: 2000,
    alt: 'The Konnect Realty team',
    source: 'client',
    prompt: 'Best: a real photo of your team or office. (AI fallback: Indian property management team of four in a bright modern office, smiling, portrait 4:5.)',
  },
  aboutDetail: {
    src: '/images/about/detail.jpg',
    width: 1600,
    height: 1200,
    alt: 'Property manager inspecting a balcony',
    prompt: `Close-up of a property manager's hands holding a checklist clipboard on a sunny balcony overlooking Chennai rooftops, 4:3. ${STYLE}`,
  },

  /* --------------------------- Contact / misc -------------------------- */
  contactOffice: {
    src: '/images/contact/office.jpg',
    width: 1600,
    height: 2000,
    alt: 'Konnect Realty office in Adyar',
    source: 'client',
    prompt: 'Real photo of your Adyar office exterior or reception. (AI fallback: warm modern reception with wooden reception desk and plants, portrait 4:5.)',
  },

  /* ----------------------------- Projects ----------------------------- */
  projSeelaMart: { src: '/images/projects/seela-mart.jpg', width: 1600, height: 1200, alt: 'Seela Mart, Adyar', source: 'client', prompt: 'Real project photo (reuse from current site).' },
  projMarieClaire: { src: '/images/projects/marie-claire.jpg', width: 1600, height: 1200, alt: 'Marie Claire Salon, Indira Nagar', source: 'client', prompt: 'Real project photo (reuse from current site).' },
  projFika: { src: '/images/projects/fika.jpg', width: 1600, height: 1200, alt: 'Fika café, Gandhi Nagar', source: 'client', prompt: 'Real project photo (reuse from current site).' },
  projBhavyam: { src: '/images/projects/bhavyam.jpg', width: 1600, height: 1200, alt: 'Bhavyam restaurant, Anna Nagar', source: 'client', prompt: 'Real project photo (reuse from current site).' },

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

  /* ------------------------------- Blog ------------------------------- */
  blogNri: {
    src: '/images/blog/nri.jpg',
    width: 1200,
    height: 800,
    alt: '',
    prompt: `Indian professional abroad on a video call on a laptop, showing a Chennai apartment on screen, cosy home office, evening light, 3:2. ${STYLE}`,
  },
  blogGuide: {
    src: '/images/blog/guide.jpg',
    width: 1200,
    height: 800,
    alt: '',
    prompt: `Flat-lay of house keys, a rental agreement document, reading glasses and a cup of filter coffee on a teak table, top-down, 3:2. ${STYLE}`,
  },
  blogMarket: {
    src: '/images/blog/market.jpg',
    width: 1200,
    height: 800,
    alt: '',
    prompt: `Modern glass commercial towers along OMR IT corridor in Chennai, blue sky, low-angle view, 3:2. ${STYLE}`,
  },
  blogMaintenance: {
    src: '/images/blog/maintenance.jpg',
    width: 1200,
    height: 800,
    alt: '',
    prompt: `Technician fixing a kitchen sink tap in a clean Chennai apartment, tools neatly arranged, bright daylight, 3:2. ${STYLE}`,
  },
} satisfies Record<string, Asset>

export type AssetKey = keyof typeof assets

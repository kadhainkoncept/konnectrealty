# Konnect Realty website

Redesign of [konnectrealty.com](https://konnectrealty.com): React 19, Vite, Tailwind CSS v4, React Router.
The content comes from the live site. The layout and scroll effects are modelled on findrealestate.com.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run lint
npm run assets    # regenerate ASSETS.md (image shot list) from the manifest
python scripts/optimize_images.py   # after adding/replacing an image: makes the -480/-800/-1200 copies
```

## Folder structure

```
.
├─ public/images/          ← put generated / real images here (see ASSETS.md)
│  ├─ brand/ hero/ home/ services/ about/ projects/ blog/ cta/ contact/
├─ scripts/assets-md.mjs   ← builds ASSETS.md from the asset manifest
└─ src/
   ├─ app/router.tsx       ← all routes (same URLs as the WordPress site)
   ├─ data/                ← ALL content lives here — edit copy without touching layout
   │  ├─ site.ts           ← company info, phones, address, nav, stats
   │  ├─ services.ts       ← 4 service pages (intro, offerings, steps, FAQs)
   │  ├─ content.ts        ← home/about copy, projects, blog posts
   │  ├─ faqs.ts           ← homepage + /faqs/ questions
   │  ├─ testimonials.ts   ← verbatim client testimonials
   │  └─ assets.ts         ← image manifest: path, size, alt text, ChatGPT prompt
   ├─ hooks/               ← useParallax, useScrollProgress, useInView, …
   ├─ components/
   │  ├─ layout/           ← Header, Footer, Logo, RootLayout
   │  ├─ sections/         ← page sections (HomeHero, ServicesList, Testimonials, …)
   │  └─ ui/               ← primitives (Img, Button, Reveal, ParallaxImage, Accordion, …)
   ├─ pages/               ← one file per page; ServicePage is a shared template
   └─ styles/index.css     ← design tokens (colours, fonts) + global styles
```

## How the parallax works

- **Home hero** (`components/sections/HomeHero.tsx`): a pinned scroll scene. The section is about 4 screens tall and the stage stays sticky. Sky, clouds, house, wordmark and fog each move at their own rate, driven by `useScrollProgress`.
- **Images** (`components/ui/ParallaxImage.tsx`): drift inside their frame as you scroll (`useParallax`).
- **3D renders** (`public/images/3d/`, from the old site): patterns from 21st.dev, rebuilt without extra libraries.
  - `ui/TiltCard.tsx`: leans with the mouse, flattens as it scrolls in, floating depth layers, glare.
  - `sections/HomeShowcase.tsx`: villa with numbered hotspots synced to a list.
  - `sections/ServicesList.tsx`: render follows the cursor.
  - `ui/RenderCard.tsx`: used on the service pages.
- **Scroll animations**:
  - `ui/ScrollWords.tsx`: words light up as you scroll.
  - `StepsSection`: a progress line fills as you scroll.
  - `<Reveal variant="clip">`: image wipe-in.
- **Section layouts** (inner pages; the home page keeps the originals). Shared sections take a `variant` prop:
  - `PageHero`: `split` (service pages, with a 3D render) or `center` (blog, FAQs, contact).
  - `StepsSection`: `timeline` (horizontal track that fills as you scroll).
  - `CtaBand`: `inset` (rounded card with a scrolling word band).
  - `FaqSection`: `columns` (two card columns), plus `FaqTabs` on /faqs/ (one FAQPage schema for all tabs).
  - `StatsBand`: `bento`. `Testimonials`: `wall` (drifting columns; a swipeable row on mobile).
  - About page (`sections/AboutSections.tsx`): expanding value panels, bento "sets us apart", pinned horizontal "why choose", editorial approach.
  - Projects: sticky stacking cards; the full story opens in a dialog (`sections/ProjectCard.tsx`).
  - Service pages: spotlight cards (`ui/SpotlightCard.tsx`). Contact section: info cards and a split form card.
- These all use `requestAnimationFrame` and `translate3d`. They only run while on screen, and they switch off for visitors with *reduce motion* enabled.

## Images

Every image is listed in `ASSETS.md` with its exact path, size and ChatGPT prompt.
Save a file at that path and it appears; until then, a labelled placeholder shows where it goes.

Each image also needs its resized copies (`name-480.webp`, `name-800.webp`, `name-1200.webp`). Run `python scripts/optimize_images.py` (needs Pillow) after adding or replacing one; `<Img>` offers them to browsers through `srcset`, so phones download the small ones.

Current sources:

- **Blog covers, favicon**: taken from konnectrealty.com.
- **Logo**: set in type (`components/layout/Logo.tsx`), no image file.
- **Share image** (`brand/og-image.jpg`): composed from the hero sky and house.
- **Everything else** (home, services, about, contact, CTA, projects): generated in ChatGPT.

## Before launch

- [ ] **Project images are AI illustrations**, not photos of Seela Mart, Marie Claire, Fika or Bhavyam. Replace them with real photos when you have them (same paths in `public/images/projects/`).
- [ ] **Contact form**: no backend yet. It opens the visitor's email app. Connect Formspree, Web3Forms or a serverless function in `components/sections/ContactSection.tsx`.
- [ ] **Blog**: cards link to posts on the current WordPress site. Migrate the posts, or move WordPress to a subdomain (e.g. `blog.konnectrealty.com`) and update `data/content.ts`.
- [ ] **Projects**: the live site has no write-up for Fika and Bhavyam. Short draft summaries were added in `data/content.ts`. Confirm them with the team and add the full stories.
- [ ] **Hosting**: configure an SPA fallback so every URL serves `index.html` (Netlify `_redirects`, Vercel `rewrites`, or Apache/Nginx rule).
- [ ] Marked drafts: homepage FAQ #2 (the live site repeats FAQ #1's answer) and the Plot & Farm intro (the live site repeats the Real Estate intro) were rewritten. Review them.
- [ ] Draft section copy from the redesign (black + blue theme), not from the live site. Review it: "Everything your property needs, under one roof.", "Every corner, covered.", "From start to finish." / "We spend our time looking after your property, not selling to you.", "Our experience runs deep.", "You live abroad. Your property doesn’t have to feel far away.", the CTA line under "Your Property. Our Responsibility.", and the About headings "Our core values." / "What sets us apart."
- [ ] OG/social image (`ogImage` in `src/data/assets.ts`) still shows the old sky render; regenerate it in the new illustration style.
- [ ] New short lines added with the section redesign (not on the live site). Review them:
  - About values intro ("Five principles behind…"), in `sections/AboutSections.tsx`.
  - Stats bento heading "Konnect in numbers." and "Fifteen years of looking after homes…", in `sections/StatsBand.tsx`.
  - Contact form panel line ("Share a few details…"), in `sections/ContactSection.tsx`.

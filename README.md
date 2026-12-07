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
- Both use `requestAnimationFrame` and `translate3d`. They only run while on screen, and they switch off for visitors with *reduce motion* enabled.

## Images

Every image is listed in `ASSETS.md` with its exact path, size and ChatGPT prompt.
Save a file at that path and it appears; until then, a labelled placeholder shows where it goes.

## Before launch

- [ ] Add all images from `ASSETS.md` (logo, project photos and team photo should be real).
- [ ] **Contact form**: no backend yet. It opens the visitor's email app. Connect Formspree, Web3Forms or a serverless function in `components/sections/ContactSection.tsx`.
- [ ] **Blog**: cards link to posts on the current WordPress site. Migrate the posts, or move WordPress to a subdomain (e.g. `blog.konnectrealty.com`) and update `data/content.ts`.
- [ ] **Projects**: the live site has no write-up for Fika and Bhavyam (template text only). Add these in `data/content.ts`.
- [ ] **Privacy policy**: replace the condensed version in `pages/PrivacyPage.tsx` with the full text.
- [ ] **Hosting**: configure an SPA fallback so every URL serves `index.html` (Netlify `_redirects`, Vercel `rewrites`, or Apache/Nginx rule).
- [ ] Marked drafts: homepage FAQ #2 (the live site repeats FAQ #1's answer) and the Plot & Farm intro (the live site repeats the Real Estate intro) were rewritten. Review them.

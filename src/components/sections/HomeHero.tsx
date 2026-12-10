import { site } from '../../data/site'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { Button } from '../ui/Button'
import { Img } from '../ui/Img'
import { imageAt } from '../ui/imageUrl'

const clamp = (v: number) => Math.min(1, Math.max(0, v))
/** Maps progress p within [a, b] to 0..1. */
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
const ease = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * Pinned, layered parallax hero.
 *
 * The section is 4 viewports tall; its stage is sticky. While you scroll:
 *  1. the headline shrinks and fades,
 *  2. the house rises and grows, the clouds part sideways,
 *  3. the KONNECT wordmark resolves with the house photo clipped inside it,
 *  4. fog rolls in and blends into the next section.
 *
 * Layers (hero-sky, hero-house, cloud-a, cloud-b, fog) come from the asset manifest.
 * With prefers-reduced-motion the section collapses to a static one-screen hero.
 */
export function HomeHero() {
  const ref = useScrollProgress<HTMLElement>((p, el) => {
    const q = (name: string) => el.querySelector<HTMLElement>(`[data-layer="${name}"]`)!
    const intro = ease(seg(p, 0, 0.32))
    const rise = ease(seg(p, 0, 0.55))
    const mark = ease(seg(p, 0.38, 0.62))
    const fog = seg(p, 0.6, 0.95)

    q('sky').style.transform = `translate3d(0, ${-rise * 3}%, 0) scale(${1.12 - rise * 0.04})`
    q('content').style.transform = `translate3d(0, ${-intro * 18}vh, 0) scale(${1 - intro * 0.12})`
    q('content').style.opacity = String(1 - intro)
    q('house').style.transform = `translate3d(-50%, ${38 - rise * 46}%, 0) scale(${1 + rise * 0.35})`
    q('house').style.opacity = String(1 - mark)
    q('cloudA').style.transform = `translate3d(${-rise * 38}vw, ${-rise * 8}vh, 0)`
    q('cloudB').style.transform = `translate3d(${rise * 38}vw, ${-rise * 4}vh, 0)`
    q('mark').style.opacity = String(mark)
    q('mark').style.transform = `scale(${1.25 - mark * 0.25})`
    q('fog').style.opacity = String(0.35 + fog * 0.65)
    q('fog').style.transform = `translate3d(0, ${(1 - fog) * 30}%, 0)`
    q('whiteout').style.opacity = String(seg(p, 0.9, 1))
    q('cue').style.opacity = String(1 - seg(p, 0, 0.08))
    // Once fully white, hide the layers so none bleed through at the stage's sub-pixel edge.
    const hidden = p >= 0.995 ? 'hidden' : ''
    el.querySelectorAll<HTMLElement>('[data-layer]:not([data-layer="whiteout"])').forEach((n) => (n.style.visibility = hidden))
  })

  return (
    <section ref={ref} aria-label="Konnect Realty" className="relative h-svh motion-safe:h-[260vh] sm:motion-safe:h-[340vh] lg:motion-safe:h-[420vh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-[linear-gradient(180deg,#b9cfe0_0%,#e6d9cb_58%,#f6d9bd_100%)]">
        {/* 1 · Sky */}
        <div data-layer="sky" className="absolute inset-0 will-change-transform">
          <Img asset="heroSky" priority decorative quiet className="size-full object-cover" />
        </div>

        {/* 2 · Clouds (behind the house) */}
        <div data-layer="cloudA" className="absolute top-[18%] -left-[8%] w-[48vw] max-w-[760px] will-change-transform">
          <Img asset="heroCloudA" sizes="48vw" decorative quiet priority className="aspect-[7/3] w-full object-contain" />
        </div>
        <div data-layer="cloudB" className="absolute top-[12%] -right-[6%] w-[38vw] max-w-[600px] will-change-transform">
          <Img asset="heroCloudB" sizes="38vw" decorative quiet priority className="aspect-[2/1] w-full object-contain" />
        </div>

        {/* 3 · Headline */}
        <div
          data-layer="content"
          className="relative z-20 flex h-full flex-col items-center px-5 pt-[17vh] text-center will-change-transform sm:pt-[19vh]"
        >
          <h1 className="display-xl text-ink">
            Reliable Management
            <br className="hidden sm:block" /> <span className="text-ink/45">for Valuable Properties.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[clamp(1.1rem,1.7vw,1.6rem)] leading-snug font-medium tracking-[-0.01em] text-ink">
            {site.subTagline.split(' & ')[0]} &amp;{' '}
            <span className="text-ink/55">{site.subTagline.split(' & ')[1]}.</span>
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button to="/contact/">Manage My Property</Button>
            <Button to="/konnect-services/" variant="outline" arrow={false}>
              Explore Services
            </Button>
          </div>
        </div>

        {/* 4 · House (foreground) */}
        <div
          data-layer="house"
          className="absolute bottom-0 left-1/2 z-10 w-[min(92vw,1150px)] will-change-transform"
          style={{ transform: 'translate3d(-50%, 38%, 0)' }}
        >
          <Img asset="heroHouse" sizes="(min-width: 1250px) 1150px, 92vw" priority quiet className="aspect-[5/3] w-full object-contain object-bottom" />
        </div>

        {/* 5 · Wordmark with the house photo clipped inside the letters */}
        <div
          data-layer="mark"
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center opacity-0 will-change-transform"
        >
          <span
            className="bg-cover bg-center bg-clip-text text-[clamp(3.4rem,15vw,17rem)] leading-[0.85] font-bold tracking-[-0.03em] text-transparent"
            style={{
              backgroundImage: `url(${imageAt('svcPropertyManagement', 800)}), url(${imageAt('heroHouse', 800)}), linear-gradient(160deg, #35302a, #8a7458 55%, #ccb69d)`,
            }}
          >
            KONNECT
          </span>
          <span className="mt-3 text-[clamp(1.2rem,3vw,2.6rem)] font-medium tracking-[0.5em] text-ink/70">REALTY</span>
        </div>

        {/* 6 · Fog + fade to page */}
        <div data-layer="fog" className="absolute inset-x-[-10%] bottom-[-8%] z-30 opacity-35 will-change-transform">
          <Img asset="heroFog" decorative quiet className="h-[55vh] w-full object-cover object-bottom" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,white_8%,rgba(255,255,255,0.6)_40%,transparent)]" />
        </div>
        <div data-layer="whiteout" className="pointer-events-none absolute inset-0 z-40 bg-white opacity-0" />

        {/* Scroll cue */}
        <div data-layer="cue" className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-3 rounded-full bg-white/75 px-4 py-2 text-[11px] font-medium tracking-[0.3em] text-ink/70 shadow-sm backdrop-blur motion-safe:flex">
          SCROLL
          <span className="h-px w-8 animate-pulse bg-ink/40" />
        </div>
      </div>
    </section>
  )
}

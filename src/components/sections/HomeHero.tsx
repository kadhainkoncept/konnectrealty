import { useEffect, useRef } from 'react'
import { site } from '../../data/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Button } from '../ui/Button'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'

/**
 * Centred headline over the empty sky of a wide street illustration. As the page
 * scrolls, the text drifts up and fades while the street eases slightly closer.
 */
export function HomeHero() {
  const text = useRef<HTMLDivElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    let frame = 0
    const update = () => {
      frame = 0
      const p = Math.min(1, window.scrollY / window.innerHeight)
      if (text.current) {
        text.current.style.transform = `translate3d(0, ${-p * 60}px, 0)`
        text.current.style.opacity = String(1 - p * 1.2)
      }
      if (art.current) art.current.style.transform = `scale(${1 + p * 0.06})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  return (
    <section aria-label="Konnect Realty" className="relative overflow-hidden bg-white pt-32 sm:pt-40">
      <div ref={text} className="container-x relative z-10 text-center will-change-transform">
        <Reveal>
          <h1 className="mx-auto max-w-4xl text-[clamp(2.6rem,5.4vw,5.1rem)] leading-[1.02] tracking-[-0.035em]">
            Reliable management <span className="text-muted">for valuable properties.</span>
          </h1>
        </Reveal>
        <Reveal delay={100}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/65">{site.subTagline}.</p>
        </Reveal>
        <Reveal delay={180} className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/contact/" variant="blue">Manage My Property</Button>
          <Button to="/konnect-services/" variant="outline" arrow={false}>
            See how it works
          </Button>
        </Reveal>
      </div>
      {/* The 3D home stands on a light stage panel */}
      <Reveal delay={250} className="container-x mt-10 sm:mt-14">
        <div className="relative">
          <div aria-hidden className="absolute inset-x-0 top-[32%] bottom-0 rounded-[2.5rem] bg-mist" />
          <div ref={art} className="relative mx-auto max-w-[1050px] origin-bottom px-2 pb-6 will-change-transform sm:pb-10">
            <Img asset="heroHouse" priority sizes="(min-width: 1100px) 1050px, 100vw" className="w-full" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}

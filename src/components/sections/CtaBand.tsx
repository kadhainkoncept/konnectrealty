import { site } from '../../data/site'
import { useParallax } from '../../hooks/useParallax'
import { Button } from '../ui/Button'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'

/**
 * The closing call to action, identical on every page (rendered once by RootLayout):
 * a light panel with the 3D villa standing in it and rising out of its top edge.
 */
export function CtaBand() {
  const art = useParallax<HTMLDivElement>(-0.05)
  return (
    <section className="bg-white pt-10 pb-20 sm:pt-16 sm:pb-28">
      <div className="container-x">
        <div className="relative grid lg:grid-cols-12 lg:items-end">
          {/* The panel starts lower on desktop so the villa clears its top edge */}
          <div aria-hidden className="absolute inset-0 rounded-[2rem] bg-mist sm:rounded-[2.5rem] lg:top-28" />

          <div className="relative order-1 p-7 sm:p-12 lg:order-2 lg:col-span-7 lg:pt-40 lg:pr-16 lg:pb-16 lg:pl-6">
            <Reveal className="label text-blue">Free property evaluation</Reveal>
            <Reveal delay={80}>
              <h2 className="display-lg mt-4 max-w-xl">
                Your Property. <span className="text-muted">Our Responsibility.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/65">
                Tell us about your home, rental or plot in Chennai. Our team will call you back with a clear plan, whether
                you are across town or across the globe.
              </p>
            </Reveal>
            <Reveal delay={200} className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact/" variant="blue">Get My Free Evaluation</Button>
              <Button href={site.phones[0].href} variant="outline" arrow={false}>
                Call {site.phones[0].label}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={120} className="relative order-2 px-6 pb-6 sm:px-12 sm:pb-10 lg:order-1 lg:col-span-5 lg:px-8 lg:pb-8">
            <div ref={art} className="relative mx-auto max-w-[460px] will-change-transform">
              <span aria-hidden className="absolute inset-x-[12%] bottom-[1%] h-[6%] rounded-[50%] bg-ink/25 blur-2xl" />
              <Img asset="popCtaVilla" sizes="(min-width: 1024px) 34vw, 90vw" className="relative w-full" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

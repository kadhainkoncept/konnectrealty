import { site } from '../../data/site'
import { Button } from '../ui/Button'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'

/**
 * The closing call to action, identical on every page (rendered once by RootLayout):
 * a light panel with the 3D house bleeding off its bottom-left corner.
 */
export function CtaBand() {
  return (
    <section className="bg-white pb-20 sm:pb-28">
      <div className="container-x">
        <div className="relative grid overflow-hidden rounded-[2rem] bg-mist lg:grid-cols-12">
          <Reveal variant="clip" className="relative order-2 min-h-[300px] overflow-hidden sm:min-h-[420px] lg:order-1 lg:col-span-5 lg:min-h-[460px]">
            <Img
              asset="isoHouse"
              decorative
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="absolute bottom-0 left-0 h-auto w-[min(115%,640px)] -translate-x-[6%] translate-y-[4%] max-w-none"
            />
          </Reveal>
          <div className="order-1 flex flex-col justify-center p-7 sm:p-12 lg:order-2 lg:col-span-7 lg:py-16 lg:pr-16 lg:pl-4">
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
        </div>
      </div>
    </section>
  )
}

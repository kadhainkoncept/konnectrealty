import { services } from '../../data/services'
import { Button } from '../ui/Button'
import { Check } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/** Offering titles, verbatim from the Property Management page. */
const checks = [services[0].offerings[1].title, services[0].offerings[3].title, services[0].offerings[0].title]

/**
 * Bento for NRI owners: statement and copy on a large tile, the handover photo, the
 * NRI-with-tablet render from the old site, and a checklist of what we handle.
 */
export function NriSection() {
  return (
    <section className="bg-white pb-20 sm:pb-32">
      <div className="container-x">
        <Reveal className="label">For NRIs &amp; Remote Owners</Reveal>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* Statement + copy */}
          <Reveal className="flex flex-col justify-between gap-10 rounded-[2rem] bg-mist p-7 sm:p-10 md:col-span-6 lg:col-span-7">
            <TwoTone strong="You live abroad." soft="Your property doesn’t have to feel far away." className="display-md" />
            <div className="grid gap-6 sm:grid-cols-2">
              <p className="leading-relaxed text-ink/70">
                Many of our clients include busy professionals, NRI property owners, and real estate investors who rely on our
                team for dependable property management services in Chennai and informed real estate guidance.
              </p>
              <p className="leading-relaxed text-ink/70">
                Owners receive clear updates about their property status, tenant matters, and maintenance work so they always
                remain informed even when they are not physically present.
              </p>
            </div>
            <Button to="/property-management-services-in-chennai/" className="self-start">
              NRI Property Management
            </Button>
          </Reveal>

          {/* Photo */}
          <Reveal variant="clip" delay={100} className="min-h-[320px] overflow-hidden rounded-[2rem] md:col-span-3 lg:col-span-5 lg:row-span-2">
            <Img
              asset="introOwners"
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
              className="size-full object-cover transition-transform duration-1000 ease-[var(--ease-out-soft)] hover:scale-105"
            />
          </Reveal>

          {/* Render */}
          <Reveal delay={150} className="grid min-h-[280px] place-items-center overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_45%,#fff3e4,#ffe4c4_55%,#e9cfae)] p-6 md:col-span-3 lg:col-span-3">
            <Img asset="isoNri" sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 80vw" className="max-h-[260px] w-auto max-w-full object-contain drop-shadow-[0_24px_24px_rgba(110,80,40,0.22)]" />
          </Reveal>

          {/* Checklist */}
          <Reveal delay={200} className="flex flex-col justify-between gap-6 rounded-[2rem] bg-ink p-7 text-white md:col-span-6 lg:col-span-4">
            <p className="text-sm text-white/55">What we handle</p>
            <ul className="space-y-4">
              {checks.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[15px] leading-snug">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white text-ink">
                    <Check className="size-3" strokeWidth={2.6} />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

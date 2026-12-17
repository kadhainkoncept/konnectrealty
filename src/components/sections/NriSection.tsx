import { services } from '../../data/services'
import { Button } from '../ui/Button'
import { Check } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'

/** Offering titles, verbatim from the Property Management page. */
const checks = [services[0].offerings[1].title, services[0].offerings[3].title, services[0].offerings[0].title]

/** The page's black band: statement and checklist on black, the NRI illustration on a light card. */
export function NriSection() {
  return (
    <section className="bg-ink py-20 text-white sm:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal className="label text-blue">For NRIs &amp; remote owners</Reveal>
          <Reveal delay={80}>
            <h2 className="display-lg mt-5">
              You live abroad. <span className="text-white/45">Your property doesn’t have to feel far away.</span>
            </h2>
          </Reveal>
          <Reveal delay={140} as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
            Owners receive clear updates about their property status, tenant matters, and maintenance work so they always remain
            informed even when they are not physically present.
          </Reveal>
          <Reveal delay={200} as="ul" className="mt-8 space-y-3">
            {checks.map((c) => (
              <li key={c} className="flex items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-blue">
                  <Check className="size-3.5" strokeWidth={2.6} />
                </span>
                {c}
              </li>
            ))}
          </Reveal>
          <Reveal delay={260} className="mt-10">
            <Button to="/property-management-services-in-chennai/" variant="blue">NRI Property Management</Button>
          </Reveal>
        </div>
        <Reveal delay={120} className="lg:col-span-6">
          <div className="grid aspect-square place-items-center rounded-[2rem] bg-mist p-8 sm:aspect-[5/4]">
            <Img asset="isoNri" sizes="(min-width: 1024px) 40vw, 90vw" className="max-h-full w-auto max-w-full object-contain" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

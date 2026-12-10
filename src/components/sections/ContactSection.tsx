import { useState, type FormEvent } from 'react'
import { services } from '../../data/services'
import { site } from '../../data/site'
import { Button } from '../ui/Button'
import { Clock, Mail, Phone, Pin } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

const field =
  'w-full border-b border-ink/20 bg-transparent py-4 text-lg outline-none transition-colors placeholder:text-ink/35 focus:border-ink'

/**
 * "Let's Talk / Konnect With us" + Free Property Evaluation form.
 *
 * NOTE: there's no backend yet. Submitting opens the visitor's email app with
 * the details pre-filled to the office email. Swap `handleSubmit` for a form
 * service (Formspree, Web3Forms, a serverless function) before launch.
 */
/** `heading={false}` on the Contact page, where the hero already says it. */
export function ContactSection({ heading = true }: { heading?: boolean }) {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const body = [
      `Name: ${d.get('name')}`,
      `Phone: ${d.get('phone')}`,
      `Email: ${d.get('email')}`,
      `Service: ${d.get('service')}`,
      `Property location: ${d.get('location')}`,
      '',
      String(d.get('message') ?? ''),
    ].join('\n')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Free Property Evaluation request')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const cards = [
    {
      icon: Phone,
      title: 'Call or WhatsApp',
      body: (
        <span className="flex flex-col">
          {site.phones.map((p) => (
            <a key={p.href} href={p.href} className="hover:text-sand-dark">{p.label}</a>
          ))}
        </span>
      ),
    },
    {
      icon: Mail,
      title: 'Email',
      body: <a href={`mailto:${site.email}`} className="break-all hover:text-sand-dark">{site.email}</a>,
    },
    {
      icon: Pin,
      title: 'Visit',
      body: (
        <a href={site.address.mapUrl} target="_blank" rel="noreferrer" className="hover:text-sand-dark">
          {site.address.lines.join(', ')}
        </a>
      ),
    },
    { icon: Clock, title: 'Office hours', body: site.hours },
  ]

  // Layout after the 21st.dev "contact cards" pattern: centred heading, a row of info cards, then the form.
  return (
    <section id="evaluation" className="scroll-mt-20 bg-cream py-20 sm:py-36">
      <div className="container-x">
        <div className={heading ? 'text-center' : 'sr-only'}>
          <Reveal className="label text-sand-dark">Let’s Talk</Reveal>
          <Reveal delay={80} className="mt-5">
            <TwoTone strong="Konnect" soft="With Us." className="text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] font-semibold tracking-[-0.045em]" />
          </Reveal>
        </div>

        <ul className={`${heading ? "mt-10 sm:mt-16" : ""} grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {cards.map(({ icon: Icon, title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 70} className="flex items-start gap-4 rounded-[1.5rem] bg-white p-5 sm:flex-col sm:gap-0 sm:p-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-peach text-sand-dark">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink/50 sm:mt-8">{title}</p>
                <div className="mt-1 text-base leading-snug break-words sm:mt-2 sm:text-lg">{body}</div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120} className="mt-4">
          <div className="grid overflow-hidden rounded-[2rem] bg-white lg:grid-cols-12">
            <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-ink p-6 text-white sm:p-12 lg:col-span-5">
              <div>
                <p className="text-sm text-white/50">Fill The Form Below</p>
                <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight font-medium tracking-tight">For a Free Property Evaluation</h3>
                <p className="mt-5 max-w-sm text-white/60">Share a few details about your property and our team will reach out to you.</p>
              </div>
              <Img asset="isoNri" sizes="340px" decorative className="animate-float mx-auto hidden w-[78%] max-w-[340px] lg:block drop-shadow-[0_30px_30px_rgba(0,0,0,0.45)]" />
            </div>
            <div className="p-6 sm:p-12 lg:col-span-7">
              {sent ? (
                <p className="text-lg text-ink/70">
                  Thank you! Your email app should have opened with your details. If it didn’t, write to us at{' '}
                  <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> or call {site.phones[0].label}.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  <label className="sr-only" htmlFor="cf-name">Full name</label>
                  <input id="cf-name" name="name" required autoComplete="name" placeholder="Full name*" className={field} />
                  <label className="sr-only" htmlFor="cf-phone">Phone</label>
                  <input id="cf-phone" name="phone" required type="tel" autoComplete="tel" placeholder="Phone / WhatsApp*" className={field} />
                  <label className="sr-only" htmlFor="cf-email">Email</label>
                  <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="Email" className={field} />
                  <label className="sr-only" htmlFor="cf-location">Property location</label>
                  <input id="cf-location" name="location" placeholder="Property location (e.g. Velachery)" className={field} />
                  <label className="sr-only" htmlFor="cf-service">Service</label>
                  <select id="cf-service" name="service" defaultValue={services[0].shortName} className={`${field} sm:col-span-2`}>
                    {services.map((s) => (
                      <option key={s.path}>{s.shortName}</option>
                    ))}
                    <option>Something else</option>
                  </select>
                  <label className="sr-only" htmlFor="cf-message">Message</label>
                  <textarea id="cf-message" name="message" rows={4} placeholder="Tell us about your property" className={`${field} resize-none sm:col-span-2`} />
                  <div className="pt-8 sm:col-span-2">
                    <Button type="submit">Send Request</Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

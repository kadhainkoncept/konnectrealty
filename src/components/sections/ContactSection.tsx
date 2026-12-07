import { useState, type FormEvent } from 'react'
import { services } from '../../data/services'
import { site } from '../../data/site'
import { Button } from '../ui/Button'
import { Clock, Mail, Phone, Pin } from '../ui/Icons'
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
export function ContactSection() {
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

  return (
    <section id="evaluation" className="scroll-mt-20 bg-cream py-28 sm:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="label text-sand-dark">Let’s Talk</Reveal>
          <Reveal delay={80} className="mt-5">
            <TwoTone strong="Konnect" soft="With Us." />
          </Reveal>
          <ul className="mt-12 space-y-7 text-lg">
            <Reveal as="li" delay={120} className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-sand-dark" />
              <span className="flex flex-col">
                {site.phones.map((p) => (
                  <a key={p.href} href={p.href} className="hover:text-sand-dark">{p.label}</a>
                ))}
              </span>
            </Reveal>
            <Reveal as="li" delay={160} className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-sand-dark" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-sand-dark">{site.email}</a>
            </Reveal>
            <Reveal as="li" delay={200} className="flex gap-4">
              <Pin className="mt-1 size-5 shrink-0 text-sand-dark" />
              <a href={site.address.mapUrl} target="_blank" rel="noreferrer" className="hover:text-sand-dark">
                {site.address.lines.join(', ')}
              </a>
            </Reveal>
            <Reveal as="li" delay={240} className="flex gap-4">
              <Clock className="mt-1 size-5 shrink-0 text-sand-dark" />
              {site.hours}
            </Reveal>
          </ul>
        </div>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="bg-white p-8 sm:p-12">
            <p className="text-sm text-ink/50">Fill The Form Below</p>
            <h3 className="mt-2 text-3xl font-medium tracking-tight">For a Free Property Evaluation</h3>
            {sent ? (
              <p className="mt-10 text-lg text-ink/70">
                Thank you! Your email app should have opened with your details. If it didn’t, write to us at{' '}
                <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> or call {site.phones[0].label}.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-2">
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
                <textarea id="cf-message" name="message" rows={3} placeholder="Tell us about your property" className={`${field} resize-none sm:col-span-2`} />
                <div className="pt-8 sm:col-span-2">
                  <Button type="submit">Send Request</Button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

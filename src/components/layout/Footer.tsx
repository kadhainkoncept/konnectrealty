import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { site } from '../../data/site'
import { ArrowUpRight } from '../ui/Icons'

const quickLinks = [
  { label: 'About Us', to: '/about/' },
  { label: 'Services', to: '/konnect-services/' },
  { label: 'Projects', to: '/konnect-projects/' },
  { label: 'Blog', to: '/blog-2/' },
  { label: 'Contact', to: '/contact/' },
]

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x pt-24 pb-10">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Contact + CTA */}
          <div className="lg:col-span-7">
            <p className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-medium tracking-[-0.03em]">
              Your property, in good hands.{' '}
              <span className="text-white/45">Wherever you are in the world.</span>
            </p>
            <Link
              to="/contact/"
              className="group mt-8 flex max-w-xl items-center justify-between border-b border-white/25 pb-4 text-lg text-white/70 transition-colors hover:text-white"
            >
              Book a free property evaluation
              <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <div className="mt-16 grid gap-10 sm:grid-cols-[1fr_1.35fr_1fr]">
              <div>
                <p className="text-sm text-white/45">Head Office</p>
                <a href={site.address.mapUrl} target="_blank" rel="noreferrer" className="mt-4 block leading-relaxed hover:text-blue">
                  {site.address.lines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </a>
              </div>
              <div>
                <p className="text-sm text-white/45">Email Us</p>
                <a href={`mailto:${site.email}`} className="mt-4 block hover:text-blue">{site.email}</a>
                <p className="mt-6 text-sm text-white/45">Office Hours</p>
                <p className="mt-2">{site.hours}</p>
              </div>
              <div>
                <p className="text-sm text-white/45">Call Us</p>
                <ul className="mt-4 space-y-1">
                  {site.phones.map((p) => (
                    <li key={p.href}><a href={p.href} className="hover:text-blue">{p.label}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10 lg:col-span-5">
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[clamp(1.5rem,2.2vw,2rem)] font-medium tracking-tight transition-colors hover:text-blue">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-10">
              <ul className="space-y-3">
                {services.map((s) => (
                  <li key={s.path}>
                    <Link to={s.path} className="text-white/70 transition-colors hover:text-white">{s.shortName}</Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="font-medium transition-colors hover:text-blue">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <p
          aria-hidden
          className="mt-14 sm:mt-24 text-[clamp(3.6rem,17vw,15.5rem)] leading-[0.8] font-medium tracking-[-0.045em] select-none"
        >
          KONNECT
        </p>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>{site.membership}</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <Link to="/faqs/" className="hover:text-white">FAQs</Link>
            <Link to="/privacy-policy/" className="hover:text-white">Privacy Policy</Link>
            <span>© {year} Konnect Realty. All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

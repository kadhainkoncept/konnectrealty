import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation } from '../../data/site'
import { useScrollDirection } from '../../hooks/useScrollDirection'
import { ChevronDown, Close, Menu } from '../ui/Icons'
import { Logo } from './Logo'

/**
 * Sticky header. Transparent over the home hero, solid white once scrolled,
 * slides away while scrolling down and returns on scroll up.
 */
export function Header() {
  const { pathname } = useLocation()
  const { scrolled, hidden } = useScrollDirection()
  const [mobileOpen, setMobileOpen] = useState(false)
  const transparent = !scrolled && !mobileOpen

  // Close the mobile menu on navigation (adjust state during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMobileOpen(false)
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
  }, [mobileOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ${
        hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
      } ${transparent ? 'bg-transparent' : 'bg-white/95 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md'}`}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <NavLink
                  to={item.to}
                  className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[17px] text-ink transition-colors hover:bg-ink/5"
                >
                  {item.label}
                  <ChevronDown className="size-4 transition-transform duration-300 group-hover:rotate-180" />
                </NavLink>
                <div className="invisible absolute top-full left-1/2 w-80 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="rounded-2xl bg-white p-2 shadow-[0_20px_60px_-20px_rgba(28,25,21,0.35)] ring-1 ring-ink/5">
                    {item.children.map((c) => (
                      <li key={c.to}>
                        <Link to={c.to} className="block rounded-xl px-4 py-3 transition-colors hover:bg-cream">
                          <span className="block font-medium">{c.label}</span>
                          {c.description && <span className="text-sm text-muted">{c.description}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-[17px] transition-colors hover:bg-ink/5 ${isActive ? 'font-medium' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact/"
            className="hidden whitespace-nowrap rounded-full bg-ink px-6 py-3 text-[17px] font-medium text-white transition-colors hover:bg-ink-soft sm:inline-flex"
          >
            Let’s Konnect
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full bg-ink text-white lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-y-auto bg-white transition-[max-height,opacity] duration-500 lg:hidden ${
          mobileOpen ? 'max-h-[calc(100dvh-76px)] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col pt-4 pb-10">
          {navigation.map((item) => (
            <div key={item.label} className="border-b border-line py-4">
              <Link to={item.to} className="text-3xl font-medium tracking-tight">
                {item.label}
              </Link>
              {item.children && (
                <ul className="mt-3 grid gap-2 pl-1">
                  {item.children.map((c) => (
                    <li key={c.to}>
                      <Link to={c.to} className="text-lg text-ink/65">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Link to="/contact/" className="mt-8 rounded-full bg-ink px-6 py-4 text-center text-lg font-medium text-white">
            Get a Free Property Evaluation
          </Link>
        </nav>
      </div>
    </header>
  )
}

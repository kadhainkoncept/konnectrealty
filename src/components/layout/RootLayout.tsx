import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { CtaBand } from '../sections/CtaBand'
import { Footer } from './Footer'
import { Header } from './Header'

export function RootLayout() {
  const { pathname } = useLocation()
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
        {/* Same closing call to action on every page except Contact, which is the form itself. */}
        {pathname !== '/contact/' && <CtaBand />}
      </main>
      <Footer />
      {/* Fresh page loads all share key "default"; key those by path so they never reuse another page's scroll. */}
      <ScrollRestoration getKey={(l) => (l.key === 'default' ? l.pathname : l.key)} />
    </>
  )
}

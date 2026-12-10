import type { ComponentType } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '../components/layout/RootLayout'
import HomePage from '../pages/HomePage'
import { services } from '../data/services'

/**
 * Routes keep the existing WordPress URLs (trailing slashes included) so
 * search rankings and old links keep working after launch.
 *
 * Pages other than home are code-split: their JS loads when first visited.
 */
const page = (load: () => Promise<{ default: ComponentType }>) => () => load().then((m) => ({ Component: m.default }))

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    HydrateFallback: () => null,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about/', lazy: page(() => import('../pages/AboutPage')) },
      { path: '/konnect-services/', lazy: page(() => import('../pages/ServicesPage')) },
      ...services.map((s) => ({ path: s.path, lazy: page(() => import('../pages/ServicePage')) })),
      { path: '/konnect-projects/', lazy: page(() => import('../pages/ProjectsPage')) },
      { path: '/blog-2/', lazy: page(() => import('../pages/BlogPage')) },
      { path: '/blog/', lazy: page(() => import('../pages/BlogPage')) },
      { path: '/faqs/', lazy: page(() => import('../pages/FaqsPage')) },
      { path: '/contact/', lazy: page(() => import('../pages/ContactPage')) },
      { path: '/privacy-policy/', lazy: page(() => import('../pages/PrivacyPage')) },
      { path: '*', lazy: page(() => import('../pages/NotFoundPage')) },
    ],
  },
])

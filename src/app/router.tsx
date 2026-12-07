import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '../components/layout/RootLayout'
import AboutPage from '../pages/AboutPage'
import BlogPage from '../pages/BlogPage'
import ContactPage from '../pages/ContactPage'
import FaqsPage from '../pages/FaqsPage'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import PrivacyPage from '../pages/PrivacyPage'
import ProjectsPage from '../pages/ProjectsPage'
import ServicePage from '../pages/ServicePage'
import ServicesPage from '../pages/ServicesPage'
import { services } from '../data/services'

/**
 * Routes keep the existing WordPress URLs (trailing slashes included) so
 * search rankings and old links keep working after launch.
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about/', element: <AboutPage /> },
      { path: '/konnect-services/', element: <ServicesPage /> },
      ...services.map((s) => ({ path: s.path, element: <ServicePage /> })),
      { path: '/konnect-projects/', element: <ProjectsPage /> },
      { path: '/blog-2/', element: <BlogPage /> },
      { path: '/blog/', element: <BlogPage /> },
      { path: '/faqs/', element: <FaqsPage /> },
      { path: '/contact/', element: <ContactPage /> },
      { path: '/privacy-policy/', element: <PrivacyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

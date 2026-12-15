import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { ConsentBanner } from './components/layout/ConsentBanner'
import { RouteFallback, RoutePendingProvider } from './components/layout/RoutePending'
import { RouteVeil } from './components/layout/RouteVeil'
import { LangProvider } from './lib/lang'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { PropertyPage } from './pages/PropertyPage'

// Lazy: the residences listing and a residence page pull in the residences model,
// the filter logic and the Firestore SDK. Keeping them out of the entry chunk means
// the home page only pays for the featured band, which mounts after paint.
import { LegalPage } from './pages/LegalPage'
import { PrivateClientPage } from './pages/PrivateClientPage'
import { BlogListPage } from './pages/BlogListPage'
import { BlogPostPage } from './pages/BlogPostPage'

import { NotFoundPage } from './pages/NotFoundPage'
import { LegalDocPage } from './pages/LegalDocPage'
import { pageView } from './lib/analytics'
import { setPageMeta } from './lib/seo'
import { privacyDoc, termsDoc } from './data/legalDocs'

// Lazy: keeps the Firestore SDK out of the main bundle (inquiry.md §4)
const InquiryPage = lazy(() => import('./pages/InquiryPage').then((m) => ({ default: m.InquiryPage })))
const AdminPage = lazy(() => import('./pages/AdminPage'))
const ResidencesPage = lazy(() => import('./pages/ResidencesPage').then((m) => ({ default: m.ResidencesPage })))
const ResidencePage = lazy(() => import('./pages/ResidencePage').then((m) => ({ default: m.ResidencePage })))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// EN-only meta; fr/es defaults to English until locale coverage lands.
const ROUTE_META: Record<string, { title: string; description?: string }> = {
  '/': {
    title: 'Legal Boutique Advisers | Legal, property & private client advice in Spain',
    description: 'Independent legal, property and private client advice in Spain · personal, discreet and tailored to international clients.',
  },
  '/about': {
    title: 'About Us · Legal Boutique Advisers',
    description: 'A boutique legal practice in Marbella: legal expertise, property advisory and private client services under one trusted roof.',
  },
  '/property': {
    title: 'Property Advisory in Spain · Legal Boutique Advisers',
    description: 'Acquiring, structuring and letting property in Spain with independent, client-side advice.',
  },
  '/property/residences': {
    title: 'Selected residences in Marbella & the Costa del Sol · Legal Boutique Advisers',
    description:
      'Houses, apartments and fincas for sale across Marbella, the Golden Mile, Benahavís, Estepona and Sotogrande — with the legal review that comes with everything we do.',
  },
  // A residence page sets its own title and description once its data has loaded;
  // this is what a deep link shows until then.
  '/property/residences/': {
    title: 'Residence · Legal Boutique Advisers',
    description: 'A selected residence marketed by Legal Boutique Advisers.',
  },
  '/legal': {
    title: 'Legal Advice in Spain · Legal Boutique Advisers',
    description: 'Residency, tax, inheritance, corporate and commercial legal advice for private and international clients in Spain.',
  },
  '/private-client': {
    title: 'Private Client Services · Legal Boutique Advisers',
    description: 'Relocation, home management, lifestyle and concierge services for international clients living in Spain.',
  },
  '/blog': {
    title: 'Journal · Legal Boutique Advisers',
    description: 'Notes on living, investing and building a life in Spain, from the Legal Boutique Advisers team.',
  },
  '/inquiry': {
    title: 'Enquire · Legal Boutique Advisers',
    description: 'Tell us about your plans in Spain. Every enquiry is read by a partner and treated with discretion.',
  },
}

function ApplyMeta() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    // Exact route first, then the longest registered prefix: /property/residences/villa-x
    // resolves to the residences entry, whose page then sets its own title once loaded.
    const prefix = Object.keys(ROUTE_META)
      .filter((route) => route !== '/' && route !== pathname && pathname.startsWith(route))
      .sort((a, b) => b.length - a.length)[0]
    const m = ROUTE_META[pathname] ?? (prefix ? ROUTE_META[prefix] : ROUTE_META['/'])
    setPageMeta(m.title, m.description)
    pageView()
  }, [pathname, search])
  return null
}

function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <RoutePendingProvider>
          <ScrollToTop />
          <ApplyMeta />
          <SiteHeader />
          <main>
            {/* One boundary for every route: it is what tells the veil that a page is
                still on its way, and it keeps the lazy imports out of the entry chunk. */}
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/property" element={<PropertyPage />} />
                <Route path="/property/residences" element={<ResidencesPage />} />
                <Route path="/property/residences/:slug" element={<ResidencePage />} />
                <Route path="/legal" element={<LegalPage />} />
                <Route path="/private-client" element={<PrivateClientPage />} />
                <Route path="/blog" element={<BlogListPage />} />
                <Route path="/blog/:slug" element={<BlogPostPage />} />
                <Route path="/privacy" element={<LegalDocPage doc={privacyDoc} />} />
                <Route path="/terms" element={<LegalDocPage doc={termsDoc} />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/inquiry" element={<InquiryPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <SiteFooter />
          <ConsentBanner />
          <RouteVeil />
        </RoutePendingProvider>
      </BrowserRouter>
    </LangProvider>
  )
}

export default App

import { useEffect } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import KobuHeader from './components/kobu/KobuHeader'
import KobuFooter from './components/kobu/KobuFooter'
import BrandPage from './pages/BrandPage'
import HomePage from './pages/HomePage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import ResidencesPage from './pages/ResidencesPage'
import ResidencePage from './pages/ResidencePage'
import ContactPage from './pages/ContactPage'
import AdminPage from './pages/AdminPage'
import NotFoundPage from './pages/NotFoundPage'
import LegalDocPage from './pages/LegalDocPage'
import { PanelProvider } from './panel/PanelProvider'
import { bootMotion } from './motion'
import { scrollToElement, scrollToTop } from './motion/scroll'

function IconSprite() {
  return (
    <svg className="sprite" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--metal-light)" />
          <stop offset="0.5" stopColor="var(--metal)" />
          <stop offset="1" stopColor="var(--metal-dark)" />
        </linearGradient>
      </defs>
      <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M3 12h17.5M14 5.5l6.5 6.5-6.5 6.5" /></symbol>
      <symbol id="i-turn" viewBox="0 0 24 24"><path d="M9.5 5.5 16 12l-6.5 6.5" /></symbol>
      <symbol id="i-doc" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M8 9h8M8 12.2h8M8 15.4h5" /></symbol>
      <symbol id="i-people" viewBox="0 0 24 24"><circle cx="9" cy="8.4" r="3.2" /><path d="M3 19.5c0-3.3 2.7-5.7 6-5.7s6 2.4 6 5.7" /><circle cx="17.2" cy="9.4" r="2.4" /><path d="M16.4 14.2c2.8.2 4.6 2.2 4.6 5" /></symbol>
      <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4.5 20v-5.5M9.5 20v-8M14.5 20v-6M19.5 20V10M4.5 9.5l5-3.2 5 2.2 5-4.8M16.3 3.7h3.2v3.2" /></symbol>
      <symbol id="i-contract" viewBox="0 0 24 24"><path d="M7 3.5h7l4.5 4.5V19a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5zM14 3.5V8h4.5M8.5 12h7M8.5 15.5h7" /></symbol>
      <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3.2l7 2.6v5.4c0 4.4-2.9 7.7-7 9.6-4.1-1.9-7-5.2-7-9.6V5.8z" /></symbol>
      <symbol id="i-home" viewBox="0 0 24 24"><path d="M3.8 11.3 12 4.3l8.2 7M6.2 9.6v9.9h11.6V9.6M10 19.5v-5.2h4v5.2" /></symbol>
      <symbol id="i-tax" viewBox="0 0 24 24"><path d="M6.5 3.5h11v17l-2.2-1.5-1.7 1.5-1.6-1.5-1.6 1.5-1.7-1.5-2.2 1.5zM14.7 8.3l-5.4 6" /><circle cx="9.7" cy="8.9" r="1.2" /><circle cx="14.3" cy="13.7" r="1.2" /></symbol>
      <symbol id="i-whatsapp" viewBox="0 0 24 24"><path d="M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.5-1.1A8.5 8.5 0 1 0 12 3.5z" /><path d="M9.2 8.4c-.4 3 2.3 6.3 5.9 6.7l1.1-1.5-1.8-1.2-.9.8c-1-.5-1.9-1.4-2.4-2.5l.8-.9-1.1-1.9z" /></symbol>
      <symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.5 3.8h3l1.4 3.9-1.9 1.4a11 11 0 0 0 5.9 5.9l1.4-1.9 3.9 1.4v3a1.8 1.8 0 0 1-2 1.8C10.7 18.5 5.5 13.3 4.7 5.8a1.8 1.8 0 0 1 1.8-2z" /></symbol>
      <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="M4.2 7.2 12 13l7.8-5.8" /></symbol>
      <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s6.5-5.6 6.5-10.6a6.5 6.5 0 0 0-13 0C5.5 15.4 12 21 12 21z" /><circle cx="12" cy="10.3" r="2.3" /></symbol>
      <symbol id="i-map" viewBox="0 0 24 24"><path d="M9 4.5 3.8 6.5v13L9 17.5l6 2 5.2-2v-13L15 6.5zM9 4.5v13M15 6.5v13" /></symbol>
      <symbol id="i-bubble" viewBox="0 0 24 24"><path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-7l-4.5 3.5v-3.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z" /></symbol>
      <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></symbol>
      <symbol id="i-screen" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="11.5" rx="1.5" /><path d="M9 20h6M12 16.5V20" /></symbol>
      <symbol id="i-key" viewBox="0 0 24 24"><circle cx="8" cy="12" r="4" /><path d="M12 12h8.5M17.5 12v3M20.5 12v2.2" /></symbol>
      <symbol id="i-case" viewBox="0 0 24 24"><rect x="4" y="7.5" width="16" height="12" rx="2" /><path d="M9 7.5V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 12.5h16" /></symbol>
      <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4.5 8h15M4.5 12h15M4.5 16h15" /></symbol>
      <symbol id="i-close" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></symbol>
      <symbol id="i-quote" viewBox="0 0 24 24"><path d="M4.5 17.5v-4.3c0-3.4 1.9-5.8 4.8-6.7l.6 1.5c-1.6.6-2.4 1.8-2.5 3.3h2.4v6.2zM13.5 17.5v-4.3c0-3.4 1.9-5.8 4.8-6.7l.6 1.5c-1.6.6-2.4 1.8-2.5 3.3h2.4v6.2z" /></symbol>
      <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2z" /></symbol>
    </svg>
  )
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let tries = 0
      let timer = 0
      const attempt = () => {
        const element = document.getElementById(id)
        if (element) {
          requestAnimationFrame(() => scrollToElement(element))
          return
        }
        if (tries++ < 24) timer = window.setTimeout(attempt, 50)
      }
      attempt()
      return () => window.clearTimeout(timer)
    }
    scrollToTop()
  }, [pathname, hash])
  return null
}

function SiteLayout() {
  return (
    <PanelProvider>
      <KobuHeader />
      <main className="bg-background text-foreground">
        <Outlet />
      </main>
      <KobuFooter />
    </PanelProvider>
  )
}

export default function App() {
  useEffect(() => {
    bootMotion()
  }, [])

  return (
    <BrowserRouter>
      <IconSprite />
      <ScrollManager />
      <Routes>
        <Route path="/brand" element={<BrandPage />} />
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/residences" element={<ResidencesPage />} />
          <Route path="/residences/:slug" element={<ResidencePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/privacy" element={<LegalDocPage doc="privacy" />} />
          <Route path="/terms" element={<LegalDocPage doc="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

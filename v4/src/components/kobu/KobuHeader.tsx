import { useCallback, useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { scrollToElement, scrollToTop } from '../../motion/scroll'
import logoMarkRaw from '../../assets/logo-lba-mark.svg?raw'
import KobuMenu from './KobuMenu'

const NAV_LINKS = [
  { id: 'services', label: 'Services', href: '/#services' },
  { id: 'residences', label: 'Residences', href: '/residences' },
  { id: 'journal', label: 'Journal', href: '/blog' },
] as const

type NavId = (typeof NAV_LINKS)[number]['id']

const SECTION_TO_NAV: Record<string, NavId> = {
  services: 'services',
  areas: 'services',
  residences: 'residences',
  journal: 'journal',
}

const HASH_TO_NAV: Record<string, NavId> = {
  services: 'services',
  areas: 'services',
  residences: 'residences',
  journal: 'journal',
}

const SECTION_FALLBACK: Record<string, string> = {
  services: 'areas',
}

export default function KobuHeader() {
  const location = useLocation()
  const [active, setActive] = useState<NavId | ''>('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark'
  )

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    const { pathname } = location

    if (pathname.startsWith('/residences')) {
      setActive('residences')
      return
    }
    if (pathname.startsWith('/blog')) {
      setActive('journal')
      return
    }
    if (pathname === '/contact') {
      setActive('')
      return
    }
    if (pathname !== '/') {
      setActive('')
      return
    }

    let frame = 0
    const update = () => {
      const focusY = window.scrollY + window.innerHeight * 0.4
      let currentId = ''
      for (const section of Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))) {
        if (section.offsetTop <= focusY) currentId = section.id
        else break
      }
      const hashNav = HASH_TO_NAV[location.hash.slice(1)] ?? ''
      setActive(SECTION_TO_NAV[currentId] ?? hashNav)
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        update()
      })
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [location])

  const toggleTheme = () => {
    const next = dark ? 'light' : 'dark'
    setDark(!dark)
    const root = document.documentElement
    root.dataset.theme = next
    root.style.colorScheme = next
    try {
      localStorage.setItem('lba-theme', next)
    } catch {
      // Theme still applies for this visit when storage is unavailable.
    }
  }

  const onNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('/#')) return
    const id = href.slice(2)
    const fallback = SECTION_FALLBACK[id]
    const target = document.getElementById(id) ?? (fallback ? document.getElementById(fallback) : null)
    if (location.pathname !== '/' || !target) return
    event.preventDefault()
    window.history.replaceState(null, '', href)
    scrollToElement(target)
  }

  return (
    <>
      <header className="kobu-page kh-header">
        <div className="kh-container kh-header__inner">
          <div className="kh-header__left">
            <nav className="kh-header__nav" aria-label="Primary">
              {NAV_LINKS.map((item) => {
                const isActive = active === item.id
                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    className={`kh-header__nav-link kh-mono${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? (item.href.includes('#') ? 'location' : 'page') : undefined}
                    onClick={(event) => onNavClick(event, item.href)}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
            <button
              className="kh-header__menu kh-mono"
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-controls="kh-menu"
              aria-expanded={menuOpen}
            >
              Menu
            </button>
          </div>

          <Link className="kh-header__brand" to="/" aria-label="Legal Boutique Advisers, home" onClick={() => { if (location.pathname === '/') scrollToTop() }}>
            <span
              className="kh-header__brand-mark"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: logoMarkRaw }}
            />
          </Link>

          <div className="kh-header__right">
            <button
              className="kh-header__icon kh-header__icon--theme"
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>
            <button
              className="kh-header__icon kh-header__icon--search"
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open search and menu"
              aria-haspopup="dialog"
              aria-controls="kh-menu"
              aria-expanded={menuOpen}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M17.9474 10.9743C17.9474 14.8262 14.8251 17.9486 10.9737 17.9486C7.12236 17.9486 4 14.8262 4 10.9743C4 7.12237 7.12236 4 10.9737 4C14.8251 4 17.9474 7.12237 17.9474 10.9743ZM16.5727 17.9879C15.0379 19.2149 13.0915 19.9486 10.9737 19.9486C6.01767 19.9486 2 15.9306 2 10.9743C2 6.01792 6.01767 2 10.9737 2C15.9298 2 19.9474 6.01792 19.9474 10.9743C19.9474 13.0922 19.2138 15.0387 17.9869 16.5736L22.0007 20.5877L20.5864 22.0019L16.5727 17.9879Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>
      {menuOpen ? <KobuMenu onClose={closeMenu} /> : null}
    </>
  )
}

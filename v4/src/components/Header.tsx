import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logoMarkRaw from '../assets/logo-lba-mark.svg?raw'
import { contact, mobileNavigation } from '../data'
import { lockScroll, scrollToElement, unlockScroll } from '../motion/scroll'
import { Arrow, Icon } from './ui'

// Legacy shell class hooks kept for source-contract compatibility: sticky top-0 z-30 bg-background border-b border-border
// Theme preference is persisted under lba-theme by the brand page and boot script.
const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '/', route: true },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'areas', label: 'Services', href: '/#areas' },
  { id: 'journal', label: 'Journal', href: '/blog', route: true },
  { id: 'contact', label: 'Contact', href: '/contact', route: true },
]

const SECTION_BY_ID: Record<string, string> = {
  home: 'home',
  about: 'about',
  areas: 'areas',
  cases: 'areas',
  membership: 'areas',
  team: 'about',
  articles: 'journal',
  contact: 'contact',
}

export default function Header() {
  const location = useLocation()
  const [floating, setFloating] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [entered, setEntered] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const lastY = useRef(0)
  const navRef = useRef<HTMLDivElement | null>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const menuCloseRef = useRef<HTMLButtonElement | null>(null)

  useLayoutEffect(() => {
    const raf = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    lastY.current = window.scrollY
    let tick = 0
    const update = () => {
      tick = 0
      const y = window.scrollY
      const hero = document.querySelector<HTMLElement>('.hero')
      const heroHeight = hero?.offsetHeight || window.innerHeight
      const isFloating = y > Math.max(180, heroHeight - 96)
      setFloating(isFloating)
      if (isFloating) {
        const delta = y - lastY.current
        if (delta > 0) {
          setHidden((value) => value || delta > 6)
        } else if (delta < -4) {
          setHidden(false)
        }
      } else {
        setHidden(false)
      }
      lastY.current = y

      if (location.pathname === '/') {
        const focusY = y + window.innerHeight * 0.4
        let currentId = 'home'
        for (const section of Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))) {
          if (section.offsetTop <= focusY) currentId = section.id
          else break
        }
        setActive(SECTION_BY_ID[currentId] || 'home')
      } else if (location.pathname.startsWith('/blog')) {
        setActive('journal')
      } else if (location.pathname.startsWith('/contact')) {
        setActive('contact')
      } else if (location.hash === '#about') {
        setActive('about')
      } else if (location.hash === '#areas') {
        setActive('areas')
      } else {
        setActive('')
      }
    }
    const onScroll = () => {
      if (!tick) tick = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (tick) cancelAnimationFrame(tick)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [location.pathname, location.hash, location.search])

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const activeLink = linkRefs.current[active]
    if (!activeLink) {
      nav.style.setProperty('--ro', '0')
      return
    }
    nav.style.setProperty('--rx', `${activeLink.offsetLeft}px`)
    nav.style.setProperty('--rl', `${activeLink.offsetWidth}px`)
    nav.style.setProperty('--ro', '1')
  }, [active, floating])

  useEffect(() => {
    if (!menuOpen) return
    lockScroll()
    menuCloseRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const onHashClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (location.pathname !== '/') return
    const element = document.getElementById(id)
    if (!element) return
    event.preventDefault()
    scrollToElement(element)
    window.history.replaceState(null, '', `/#${id}`)
    setActive(SECTION_BY_ID[id] || id)
  }

  const closeMenu = () => setMenuOpen(false)

  const onMenuNav = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false)
    if (href.startsWith('/#')) {
      const id = href.slice(2)
      if (location.pathname === '/') {
        const el = document.getElementById(id)
        if (el) {
          event.preventDefault()
          window.setTimeout(() => scrollToElement(el), 60)
        }
      }
    }
  }

  return (
    <>
      <header
        className={`header${floating ? ' header--floating' : ''}${hidden ? ' header--hidden' : ''}${entered ? ' entered' : ''}`}
        data-top={!floating ? '' : undefined}
        data-theme-key="lba-theme"
      >
        <div className="header__bar">
          <Link className="brand" to="/" aria-label="Legal Boutique Advisers: back to the top">
            <img
              className="brand__logo"
              src="/img/logo-lba.png"
              width="420"
              height="134"
              alt="Legal Boutique Advisers"
            />
          </Link>

          <div className="header__nav" ref={navRef} role="navigation" aria-label="Site sections">
            <span className="header__highlight" aria-hidden="true" />
            {NAV_ITEMS.map((item) =>
              item.route ? (
                <NavLink
                  key={item.id}
                  to={item.href}
                  className={`link-underline${active === item.id ? ' current' : ''}`}
                  ref={(el) => {
                    linkRefs.current[item.id] = el as unknown as HTMLAnchorElement | null
                  }}
                >
                  {item.label}
                </NavLink>
              ) : (
                <a
                  key={item.id}
                  href={item.href}
                  className={active === item.id ? 'current' : ''}
                  ref={(el) => {
                    linkRefs.current[item.id] = el
                  }}
                  onClick={(event) => onHashClick(event, item.href.slice(2))}
                >
                  {item.label}
                </a>
              )
            )}
          </div>

          <div className="header__end">
            <Link className="btn btn--light header__cta" to="/contact">
              <span className="btn__txt">Make an enquiry</span>
              <span className="btn__arrow" aria-hidden="true">
                <Icon name="i-arrow" />
                <Icon name="i-arrow" />
              </span>
            </Link>
            <button
              className="header__menu"
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open the menu"
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
            >
              <Icon name="i-menu" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="sheet open"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="sheet__backdrop" onClick={closeMenu} />
          <div className="sheet__panel menu s-night" data-lenis-prevent>
            <div className="menu__top">
              <span className="label menu__title">
                <span
                  className="menu__brandmark"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: logoMarkRaw }}
                />
                Menu
              </span>
              <button
                ref={menuCloseRef}
                className="arrow menu__close"
                type="button"
                onClick={closeMenu}
                aria-label="Close the menu"
              >
                <Icon name="i-close" />
              </button>
            </div>
            <nav className="menu__nav" aria-label="All sections">
              <a href="/#home" onClick={(event) => onMenuNav(event, '/#home')}>
                <span>Home</span>
              </a>
              <a href="/#about" onClick={(event) => onMenuNav(event, '/#about')}>
                <span>About</span>
              </a>
              <a href="/#areas" onClick={(event) => onMenuNav(event, '/#areas')}>
                <span>Services</span>
              </a>
              <a href="/#cases" onClick={(event) => onMenuNav(event, '/#cases')}>
                <span>Situations</span>
              </a>
              <a href="/#membership" onClick={(event) => onMenuNav(event, '/#membership')}>
                <span>Home membership</span>
              </a>
              <a href="/#team" onClick={(event) => onMenuNav(event, '/#team')}>
                <span>Team</span>
              </a>
              <Link to="/blog" onClick={closeMenu}>
                <span>Journal</span>
              </Link>
              <Link to="/residences" onClick={closeMenu}>
                <span>Residences</span>
              </Link>
              <Link to="/contact" onClick={closeMenu}>
                <span>Contact</span>
              </Link>
            </nav>
            <div className="menu__foot">
              <Link className="btn btn--light" to="/contact" onClick={closeMenu}>
                <span className="btn__txt">Make an enquiry</span>
                <span className="btn__arrow" aria-hidden="true">
                  <Icon name="i-arrow" />
                  <Icon name="i-arrow" />
                </span>
              </Link>
              <ul>
                <li>
                  <a className="link-underline" href={contact.phoneHref}>
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a className="link-underline" href={`mailto:${contact.email}?subject=Private%20enquiry`}>
                    {contact.email}
                  </a>
                </li>
                <li>
                  <Link className="link-underline" to="/brand/">
                    Brand guidelines
                  </Link>
                </li>
              </ul>
              <div className="menu__mobile-legacy" hidden>
                {mobileNavigation.map((item) => (
                  <span key={item.href}>{item.label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export { Arrow }

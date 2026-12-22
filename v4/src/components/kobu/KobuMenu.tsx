import { useEffect, useMemo, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { contact, servicePillars, services, situations } from '../../data'
import { posts } from '../../data/posts'
import { residences } from '../../data/residences'
import { lockScroll, scrollToElement, scrollToTop, unlockScroll } from '../../motion/scroll'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Situations', href: '/#situations' },
  { label: 'Residences', href: '/residences' },
  { label: 'Journal', href: '/blog' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/contact' },
]

type SearchItem = { label: string; meta?: string; href: string; search?: string }
type SearchGroup = { title: string; items: SearchItem[] }

const SEARCH_GROUPS: SearchGroup[] = [
  {
    title: 'Pages',
    items: [...NAV_LINKS, { label: 'Brand guidelines', href: '/brand' }],
  },
  {
    title: 'Services',
    items: [
      ...servicePillars.map((item) => ({
        label: item.title,
        meta: item.meta,
        href: '/#services',
        search: item.text,
      })),
      ...services.map((item) => ({
        label: item.title,
        meta: item.meta,
        href: '/#services',
        search: item.text,
      })),
    ],
  },
  {
    title: 'Situations',
    items: situations.map((item) => ({
      label: item.title,
      meta: item.tag,
      href: '/#situations',
      search: item.text,
    })),
  },
  {
    title: 'Residences',
    items: residences
      .filter((item) => item.status === 'published')
      .map((item) => ({
        label: item.title,
        meta: `${item.area} · ${item.type}`,
        href: `/residences/${item.slug}`,
        search: `${item.excerpt} ${item.features.join(' ')}`,
      })),
  },
  {
    title: 'Journal',
    items: posts.map((item) => ({
      label: item.title,
      meta: item.topic,
      href: `/blog/${item.slug}`,
      search: item.excerpt,
    })),
  },
]

const SECTION_FALLBACK: Record<string, string> = {
  services: 'areas',
  situations: 'cases',
}

type Props = {
  onClose: () => void
}

export default function KobuMenu({ onClose }: Props) {
  const location = useLocation()
  const [query, setQuery] = useState('')
  const panelRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const hasQuery = query.trim().length > 0

  const filteredGroups = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (!tokens.length) return []
    return SEARCH_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const haystack = `${item.label} ${item.meta ?? ''} ${item.search ?? ''}`.toLowerCase()
        return tokens.every((token) => haystack.includes(token))
      }),
    })).filter((group) => group.items.length > 0)
  }, [query])

  useEffect(() => {
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    lockScroll()
    inputRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])')
      ).filter((element) => element.getClientRects().length > 0)
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const activeElement = document.activeElement
      if (event.shiftKey && (activeElement === first || !panel.contains(activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (activeElement === last || !panel.contains(activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      unlockScroll()
      document.removeEventListener('keydown', onKeyDown)
      if (trigger?.isConnected) trigger.focus()
    }
  }, [onClose])

  const onNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    onClose()
    if (href === '/') {
      if (location.pathname === '/') {
        event.preventDefault()
        window.setTimeout(scrollToTop, 60)
      }
      return
    }
    if (!href.startsWith('/#')) return
    const id = href.slice(2)
    const fallback = SECTION_FALLBACK[id]
    const target = document.getElementById(id) ?? (fallback ? document.getElementById(fallback) : null)
    if (location.pathname !== '/' || !target) return
    event.preventDefault()
    window.history.replaceState(null, '', href)
    window.setTimeout(() => scrollToElement(target), 60)
  }

  return (
    <div
      className="kobu-page kh-menu"
      id="kh-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu and search"
    >
      <div className="kh-menu__backdrop" aria-hidden="true" onClick={onClose} />
      <div className="kh-menu__panel" ref={panelRef}>
        <div className="kh-menu__top">
          <span className="kh-menu__label kh-mono">Menu</span>
          <button className="kh-menu__close" type="button" onClick={onClose} aria-label="Close menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="kh-menu__body" data-lenis-prevent>
          <label className="kh-menu__search">
            <span className="kh-menu__search-label kh-mono">Search</span>
            <input
              ref={inputRef}
              className="kh-menu__input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Services, situations, residences, journal"
              autoComplete="off"
              spellCheck={false}
            />
          </label>

          {hasQuery ? (
            <div className="kh-menu__results-wrap">
              {filteredGroups.length ? (
                filteredGroups.map((group) => (
                  <div className="kh-menu__group" key={group.title}>
                    <p className="kh-menu__group-title kh-mono">{group.title}</p>
                    <ul className="kh-menu__results">
                      {group.items.map((item, index) => (
                        <li key={`${group.title}-${index}-${item.href}`}>
                          <Link
                            className="kh-menu__result"
                            to={item.href}
                            onClick={(event) => onNavClick(event, item.href)}
                          >
                            <span className="kh-menu__result-label">{item.label}</span>
                            {item.meta ? (
                              <span className="kh-menu__result-meta kh-mono">{item.meta}</span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <p className="kh-menu__empty">No results for "{query.trim()}".</p>
              )}
            </div>
          ) : (
            <nav className="kh-menu__nav" aria-label="Site">
              {NAV_LINKS.map((item, index) => (
                <Link
                  key={item.href}
                  className="kh-menu__nav-link"
                  to={item.href}
                  onClick={(event) => onNavClick(event, item.href)}
                >
                  <span className="kh-menu__nav-index kh-mono">{String(index + 1).padStart(2, '0')}</span>
                  <span className="kh-menu__nav-label">{item.label}</span>
                  <span className="kh-menu__nav-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </nav>
          )}

          <div className="kh-menu__foot">
            <Link className="kh-menu__cta" to="/contact" onClick={onClose}>
              Make an enquiry <span aria-hidden="true">↗</span>
            </Link>
            <div className="kh-menu__contact">
              <a href={`mailto:${contact.email}?subject=Private%20enquiry`}>{contact.email}</a>
              <a href={contact.phoneHref}>{contact.phone}</a>
              <a href={contact.whatsapp} target="_blank" rel="noopener">
                WhatsApp
              </a>
            </div>
            <Link className="kh-menu__brand-link kh-mono" to="/brand" onClick={onClose}>
              Brand guidelines
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

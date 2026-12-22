import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Link } from 'react-router-dom'
import { getPanel } from './panelData'
import { lockScroll, unlockScroll } from '../motion/scroll'
import '../styles/kobu-tokens.css'
import '../styles/kobu-panel.css'

type PanelContextValue = {
  openPanel: (id: string, subject?: string) => void
  closePanel: () => void
}

const PanelContext = createContext<PanelContextValue>({
  openPanel: () => undefined,
  closePanel: () => undefined,
})

export function usePanel() {
  return useContext(PanelContext)
}

export function PanelProvider({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [subject, setSubject] = useState<string | undefined>(undefined)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const closePanel = useCallback(() => {
    setOpenId(null)
    setSubject(undefined)
  }, [])

  const openPanel = useCallback((id: string, nextSubject?: string) => {
    if (!getPanel(id)) return
    const active = document.activeElement
    triggerRef.current =
      active instanceof HTMLElement && active !== document.body ? active : null
    setSubject(nextSubject)
    setOpenId(id)
  }, [])

  useEffect(() => {
    if (!openId) return
    const trigger = triggerRef.current
    lockScroll()
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePanel()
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
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
      if (trigger?.isConnected) trigger.focus()
    }
  }, [openId, closePanel])

  const panel = openId ? getPanel(openId) : null
  const targetSubject = subject || panel?.subject || panel?.title || ''

  return (
    <PanelContext.Provider value={{ openPanel, closePanel }}>
      {children}
      {panel && (
        <div
          className="kobu-page kh-panel-root panel-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={panel.title}
        >
          <div className="kh-panel__backdrop" onClick={closePanel} aria-hidden="true" />
          <div className="kobu-page kh-panel" data-lenis-prevent ref={panelRef}>
            <button
              ref={closeRef}
              className="kh-panel__close"
              type="button"
              onClick={closePanel}
              aria-label="Close"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 4l12 12M16 4L4 16" />
              </svg>
            </button>
            <figure className="kh-panel__photo">
              <img src={panel.image} alt={panel.imageAlt} />
            </figure>
            <div className="kh-panel__content">
              <p className="kh-panel__eyebrow">{panel.eyebrow}</p>
              <h2 className="kh-panel__title">{panel.title}</h2>
              {panel.subtitle && <p className="kh-panel__subtitle">{panel.subtitle}</p>}
              {panel.paragraphs.map((paragraph) => (
                <p className="kh-panel__text" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {panel.items && panel.items.length > 0 && (
                <>
                  {panel.itemsTitle && <h3 className="kh-panel__list-title">{panel.itemsTitle}</h3>}
                  <ul className="kh-panel__list">
                    {panel.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
              {panel.groups?.map((group) => (
                <div className="kh-panel__group" key={group.title}>
                  <h3 className="kh-panel__group-title">{group.title}</h3>
                  <ul className="kh-panel__list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {panel.who && (
                <div className="kh-panel__who">
                  <img src={panel.who.image} alt="" aria-hidden="true" />
                  <p className="kh-panel__who-text">
                    <strong className="kh-panel__who-name">{panel.who.name}</strong>
                    <span className="kh-panel__who-role">{panel.who.role}</span>
                  </p>
                </div>
              )}
              <div className="kh-panel__actions">
                <Link
                  className="kh-panel__cta"
                  to={`/contact?subject=${encodeURIComponent(targetSubject)}`}
                  onClick={closePanel}
                >
                  <span>{panel.ctaLabel}</span>
                  <svg className="kh-panel__cta-arrow" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2 10L10 2M4 2h6v6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </PanelContext.Provider>
  )
}

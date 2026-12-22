import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { situations } from '../../data'
import { usePanel } from '../../panel/PanelProvider'
import '../../styles/kobu-tokens.css'
import '../../styles/kobu-ticker.css'

const LOOP_SPEED = 32
const firstRow = situations.slice(0, 5)
const secondRow = situations.slice(5, 10)

type Situation = (typeof situations)[number]

function TickerRow({
  items,
  reverse,
  rowIndex,
  reduced,
}: {
  items: Situation[]
  reverse?: boolean
  rowIndex: number
  reduced: boolean
}) {
  const { openPanel } = usePanel()
  const trackRef = useRef<HTMLUListElement | null>(null)
  const [ready, setReady] = useState(false)
  const row = items
  const duplicated = reduced ? row : [...row, ...row]

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      const seconds = track.scrollWidth / 2 / LOOP_SPEED
      track.style.setProperty('--loop', `${seconds.toFixed(2)}s`)
      setReady(true)
    }
    measure()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [items])

  return (
    <div
      className={`kh-situations__ticker${reverse ? ' kh-situations__ticker--reverse' : ''}`}
      data-ready={ready ? 'true' : undefined}
      role="region"
      aria-label={`Situations, row ${rowIndex + 1}`}
    >
      <ul className="kh-situations__track" ref={trackRef}>
        {duplicated.map((item, index) => {
          const clone = index >= row.length
          return (
            <li
              className="kh-situations__item"
              key={`${item.title}-${index}`}
              aria-hidden={clone || undefined}
            >
              <button
                className="kh-situations__card"
                type="button"
                aria-haspopup="dialog"
                tabIndex={clone ? -1 : 0}
                onClick={() => openPanel(item.panel)}
              >
                <span className="kh-situations__tag">{item.tag}</span>
                <span className="kh-situations__title">{item.title}</span>
                <span className="kh-situations__text">{item.text}</span>
                <span className="kh-situations__more">
                  View the service
                  <svg className="kh-situations__arrow" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2 10L10 2M4 2h6v6" />
                  </svg>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function KobuSituations() {
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(true)
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = () => setReduced(media.matches)
    onMotionChange()
    media.addEventListener?.('change', onMotionChange)
    return () => media.removeEventListener?.('change', onMotionChange)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? true),
      { rootMargin: '120px' }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const isPaused = paused || !visible

  return (
    <section
      ref={sectionRef}
      id="situations"
      className={`kh-situations${isPaused ? ' kh-situations--paused' : ''}`}
    >
      <div className="kh-container kh-situations__top">
        <div className="kh-situations__head">
          <p className="kh-eyebrow kh-situations__eyebrow">Situations we handle</p>
          <p className="kh-situations__desc">
            Some of the situations international clients bring to us. Select one to see the service
            behind it.
          </p>
        </div>
        {!reduced && (
          <button
            className="kh-situations__pause"
            type="button"
            aria-pressed={paused}
            aria-label={paused ? 'Play situations' : 'Pause situations'}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? 'Play' : 'Pause'}
          </button>
        )}
      </div>
      <div className="kh-situations__rows">
        <TickerRow items={firstRow} rowIndex={0} reduced={reduced} />
        <TickerRow items={secondRow} rowIndex={1} reverse reduced={reduced} />
      </div>
    </section>
  )
}

import { useLayoutEffect, useRef, useState } from 'react'
import { situations } from '../data'
import { usePanel } from '../panel/PanelProvider'
import './ticker.css'

const LOOP_SPEED = 32

type Situation = (typeof situations)[number]

function TickerRow({
  items,
  reverse,
  paused,
  rowIndex,
}: {
  items: Situation[]
  reverse?: boolean
  paused: boolean
  rowIndex: number
}) {
  const { openPanel } = usePanel()
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLUListElement | null>(null)
  const [ready, setReady] = useState(false)
  const row = items
  const duplicated = [...row, ...row]

  useLayoutEffect(() => {
    const track = trackRef.current
    const wrapper = wrapperRef.current
    if (!track || !wrapper) return
    const measure = () => {
      const half = track.scrollWidth / 2
      const seconds = Math.max(24, half / LOOP_SPEED)
      wrapper.style.setProperty('--loop', `${seconds.toFixed(1)}s`)
      setReady(true)
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      resize.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [items])

  return (
    <div
      ref={wrapperRef}
      className={`ticker${reverse ? ' ticker--reverse' : ''}${paused ? ' ticker--paused' : ''}`}
      data-ticker
      data-ready={ready ? 'true' : undefined}
      role="region"
      aria-label={`Situations, row ${rowIndex + 1}`}
    >
      <ul className="ticker__track" ref={trackRef}>
        {duplicated.map((item, index) => (
          <li className="case" key={`${item.title}-${index}`} aria-hidden={index >= items.length}>
            <button
              className="case__open"
              type="button"
              onClick={() => openPanel(item.panel)}
              aria-haspopup="dialog"
              tabIndex={index >= items.length ? -1 : 0}
            >
              <span className="label case__tag">{item.tag}</span>
              <span className="case__title">{item.title}</span>
              <span className="case__txt">{item.text}</span>
              <span className="case__more">View the service</span>
              <span className="arrow case__arrow" aria-hidden="true">
                <span className="arrow__ic">
                  <svg className="ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                  <svg className="ic" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function SituationsTicker() {
  const [paused, setPaused] = useState(false)
  const firstRow = situations.slice(0, 5)
  const secondRow = situations.slice(5, 10)

  return (
    <section className="section cases s-paper" id="cases" data-link="#areas">
      <div className="container cases__top">
        <header className="head">
          <p className="label" data-reveal="rise">
            Situations
          </p>
          <h2 className="title" data-reveal="lines">
            <span className="l">
              <span>Situations</span>
            </span>
            <span className="l">
              <span className="dim">we handle.</span>
            </span>
          </h2>
        </header>
        <div className="cases__side" data-reveal="rise" style={{ '--i': 3 } as React.CSSProperties}>
          <p className="text">
            Some of the situations international clients bring to us. Select one to see the service
            behind it.
          </p>
          <button
            className="cases__pause"
            type="button"
            aria-pressed={paused}
            aria-label={paused ? 'Play situations' : 'Pause situations'}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>

      <div className="cases__rows" data-reveal="fade" style={{ '--i': 4 } as React.CSSProperties}>
        <TickerRow items={firstRow} paused={paused} rowIndex={0} />
        <TickerRow items={secondRow} paused={paused} rowIndex={1} reverse />
      </div>
    </section>
  )
}

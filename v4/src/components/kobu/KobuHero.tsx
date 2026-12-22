import { useEffect, useRef, useState } from 'react'
import { heroSlides, partners, services } from '../../data'

const SLIDE_MS = 5600
const ARROW_PATH = 'M9 5V7H15.59L4 18.59L5.41 20L17 8.41V15H19V5H9Z'
const PARTNER_KEYS = ['marisela', 'esther'] as const

export default function KobuHero() {
  const [index, setIndex] = useState(0)
  const chipsRef = useRef<HTMLUListElement | null>(null)
  const chipButtons = useRef<(HTMLButtonElement | null)[]>([])
  const chipFills = useRef<(HTMLSpanElement | null)[]>([])
  const partnerTimer = useRef<HTMLElement | null>(null)
  const count = Math.min(heroSlides.length, services.length)
  const slide = heroSlides[index]
  const service = services[index]

  const go = (next: number) => setIndex(((next % count) + count) % count)

  useEffect(() => {
    const list = chipsRef.current
    const chip = chipButtons.current[index]
    if (!list || !chip) return
    if (list.scrollWidth <= list.clientWidth + 4) return
    const left = chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2
    list.scrollTo({
      left: Math.max(0, left),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }, [index])
  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const chip = chipFills.current[index]
    if (chip) chip.style.transform = `scaleX(${reduced ? 1 : 0})`
    if (partnerTimer.current) {
      partnerTimer.current.style.transform = `scaleX(${reduced ? 1 : 0})`
    }
    if (reduced) return

    let raf = 0
    let elapsed = 0
    let last = performance.now()
    const tick = (now: number) => {
      const delta = Math.min(100, now - last)
      last = now
      if (!document.hidden) {
        elapsed += delta
        const progress = Math.min(1, elapsed / SLIDE_MS)
        const scale = progress.toFixed(4)
        const activeChip = chipFills.current[index]
        if (activeChip) activeChip.style.transform = `scaleX(${scale})`
        if (partnerTimer.current) partnerTimer.current.style.transform = `scaleX(${scale})`
        if (progress >= 1) {
          setIndex((value) => (value + 1) % count)
          return
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [index, count])

  if (!slide || !service) return null

  return (
    <section className="kh-hero" id="home" aria-label="Legal Boutique Advisers">
      <div className="kh-container kh-hero__inner">
        <div className="kh-hero__top" data-reveal="rise">
          <ul className="kh-hero__chips" aria-label="Services" ref={chipsRef}>
            {heroSlides.slice(0, count).map((item, itemIndex) => (
              <li key={item.title}>
                <button
                  className={`kh-hero__chip${itemIndex === index ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={itemIndex === index}
                  ref={(element) => {
                    chipButtons.current[itemIndex] = element
                  }}
                  onClick={() => setIndex(itemIndex)}
                >
                  <span>{item.title}</span>
                  <span className="kh-hero__chip-line" aria-hidden="true">
                    <i
                      ref={(element) => {
                        chipFills.current[itemIndex] = element
                      }}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="kh-hero__controls">
            <button
              className="kh-hero__nav"
              type="button"
              aria-label="Previous service"
              onClick={() => go(index - 1)}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              className="kh-hero__nav"
              type="button"
              aria-label="Next service"
              onClick={() => go(index + 1)}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="kh-photo kh-hero__media" data-reveal="photo">
          {services.slice(0, count).map((item, itemIndex) => (
            <img
              key={item.id}
              src={item.image}
              width="960"
              height="640"
              alt={itemIndex === index ? item.alt : ''}
              aria-hidden={itemIndex !== index}
             
              fetchPriority={itemIndex === 0 ? 'high' : undefined}
              className={itemIndex === index ? 'is-active' : ''}
              data-parallax="1"
            />
          ))}

          <aside className="kh-hero__partner" aria-label="Who leads this service">
            {PARTNER_KEYS.map((key) => {
              const person = partners[key]
              const isActive = key === slide.partner
              return (
                <div
                  className={`kh-hero__person${isActive ? ' is-active' : ''}`}
                  key={key}
                  aria-hidden={!isActive}
                >
                  <img
                    src={person.image}
                    width="320"
                    height="400"
                    alt={person.alt}
                   
                  />
                  <div className="kh-hero__info">
                    <p className="kh-hero__name">{person.name}</p>
                    <p className="kh-mono kh-hero__role">{person.role}</p>
                    <span className="kh-hero__timer" aria-hidden="true">
                      <i
                        ref={(element) => {
                          if (isActive) partnerTimer.current = element
                        }}
                      />
                    </span>
                    <p className="kh-hero__note">{person.note}</p>
                  </div>
                </div>
              )
            })}
          </aside>
        </div>

        <div className="kh-hero__caption" data-reveal="rise">
          <div className="kh-hero__cap-main">
            <h2 className="kh-hero__title">
              <span>{slide.title}</span>
              <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d={ARROW_PATH} fill="currentColor" />
              </svg>
            </h2>
            <p className="kh-mono kh-hero__meta">{service.meta}</p>
            <p className="kh-hero__blurb">{slide.blurb}</p>
          </div>
          <span className="kh-chip">Advised by LBA</span>
        </div>
      </div>
    </section>
  )
}

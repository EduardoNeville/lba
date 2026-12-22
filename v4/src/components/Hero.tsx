import { useEffect, useRef, useState } from 'react'
import { heroSlides, partners } from '../data'
import { Icon } from './ui'

const SLIDE_MS = 5600

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [covered, setCovered] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const heroRef = useRef<HTMLElement | null>(null)
  const timerRef = useRef<HTMLElement | null>(null)

  const active = heroSlides[index]
  const partner = partners[active.partner]

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const tick = (now: number) => {
      const start = performance.now()
      const advance = (time: number) => {
        const progress = Math.min(1, (time - start) / SLIDE_MS)
        if (timerRef.current) timerRef.current.style.transform = `scaleX(${progress})`
        if (progress >= 1) {
          setIndex((value) => (value + 1) % heroSlides.length)
          return
        }
        raf = requestAnimationFrame(advance)
      }
      raf = requestAnimationFrame(advance)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [index])

  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current
      if (!hero) return
      const height = hero.offsetHeight || window.innerHeight
      const p = Math.max(0, Math.min(1, window.scrollY / height))
      setScrollProgress(p)
      setCovered(p >= 1)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section
      className={`hero stick s-paper${covered ? ' covered' : ''}`}
      id="home"
      data-hero
      ref={heroRef}
    >
      <div
        className="hero__stage"
        style={{ transform: `translate3d(0, ${(-scrollProgress * 0.075 * 100).toFixed(2)}vh, 0)` }}
      >
        <div className="hero__copy">
          <div className="hero__upper">
            <p className="label hero__label" data-enter>
              Law · Real estate · Property management
            </p>
            <h1 className="hero__title" data-enter>
              <span className="l group-underline">
                <span>Lawyers and advisers</span>
              </span>
              <span className="l">
                <span>in Marbella.</span>
              </span>
            </h1>
          </div>

          <div className="hero__side">
            <div className="hero__blurbs" data-enter>
              {heroSlides.map((slide, slideIndex) => (
                <p
                  className={`hero__blurb${slideIndex === index ? ' active' : ''}`}
                  key={slide.title}
                  aria-hidden={slideIndex !== index}
                >
                  {slide.blurb}
                </p>
              ))}
            </div>
          </div>

          <ul className="hero__areas" aria-label="Services">
            {heroSlides.map((slide, slideIndex) => (
              <li data-enter key={slide.title}>
                <button
                  className={`chip${slideIndex === index ? ' active' : ''}`}
                  type="button"
                  aria-pressed={slideIndex === index}
                  onClick={() => setIndex(slideIndex)}
                >
                  {slide.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__frame">
          <div className="hero__bg">
            <img
              src="/img/hero-1672.webp"
              width="1672"
              height="910"
              alt=""
              fetchPriority="high"
             
              data-parallax="1"
            />
          </div>

          <aside className="hero__partner glass" data-enter aria-label="Who leads this service">
            {(['marisela', 'esther'] as const).map((key) => {
              const person = partners[key]
              const isActive = key === active.partner
              return (
                <div
                  className={`hero__person${isActive ? ' active' : ''}`}
                  data-partner={key}
                  key={key}
                  aria-hidden={!isActive}
                >
                  <img
                    src={person.image}
                    width="320"
                    height="400"
                    alt={person.alt}
                   
                  />
                  <div className="hero__info">
                    <p className="hero__name">{person.name}</p>
                    <p className="label hero__role">{person.role}</p>
                    <span className="hero__timer" aria-hidden="true">
                      <i
                        ref={isActive ? timerRef : undefined}
                        style={{ transform: 'scaleX(0)' }}
                      />
                    </span>
                    <p className="hero__note">{person.note}</p>
                  </div>
                </div>
              )
            })}
          </aside>
        </div>
      </div>
      <div
        className="hero__veil"
        aria-hidden="true"
        style={{ opacity: scrollProgress * 0.6 }}
      />
      <span className="hero__a11y" aria-live="polite">
        <Icon name="i-arrow" /> {active.title}
      </span>
    </section>
  )
}

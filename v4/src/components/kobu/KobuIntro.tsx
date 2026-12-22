import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'

const STATEMENT =
  'We are a law firm, real estate agency and property management company working as one team, for international clients in Spain.'
const META = ['Marbella · Costa del Sol', 'Law · Real Estate · Private Client']
const ARROW_PATH = 'M9 5V7H15.59L4 18.59L5.41 20L17 8.41V15H19V5H9Z'
const WORDS = STATEMENT.split(' ')
const LEAD_WORDS = 8

export default function KobuIntro() {
  const [seen, setSeen] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const section = sectionRef.current
    if (!section) return
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setSeen(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          setSeen(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.2 }
    )
    observer.observe(section)
    const fallback = window.setTimeout(() => setSeen(true), 1500)
    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  return (
    <section className="kh-intro" id="about" ref={sectionRef}>
      <div className="kh-container kh-intro__inner">
        <div className="kh-intro__grid">
          <div className="kh-intro__lead">
            <h1 className={`kh-intro__statement${seen ? ' is-seen' : ''}`}>
              {WORDS.map((word, wordIndex) => (
                <span
                  key={`${word}-${wordIndex}`}
                  className={`kh-intro__word ${wordIndex < LEAD_WORDS ? 'kh-intro__word--lead' : 'kh-intro__word--muted'}`}
                  style={{ '--i': wordIndex } as CSSProperties}
                >
                  {word}
                  {wordIndex < WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>
          </div>
          <div className="kh-intro__side">
            {META.map((line) => (
              <p className="kh-mono kh-intro__meta" key={line}>
                {line}
              </p>
            ))}
            <Link className="kh-biglink kh-intro__link-mobile" to="/contact">
              Discuss a Project
              <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d={ARROW_PATH} fill="currentColor" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="kh-intro__foot">
          <Link className="kh-biglink" to="/contact">
            Discuss a Project
            <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d={ARROW_PATH} fill="currentColor" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

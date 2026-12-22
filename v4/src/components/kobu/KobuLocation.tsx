import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'

const ARROW_PATH = 'M9 5V7H15.59L4 18.59L5.41 20L17 8.41V15H19V5H9Z'

export default function KobuLocation() {
  return (
    <section className="kh-location">
      <div className="kh-container kh-location__inner">
        <h2 className="kh-location__head" data-reveal="lines">
          <span className="l">
            <span className="kh-location__line kh-location__line--muted">On location</span>
          </span>
          <span className="l" style={{ '--n': 1 } as CSSProperties}>
            <span className="kh-location__line">Marbella.</span>
          </span>
        </h2>

        <div className="kh-location__grid">
          <div className="kh-photo kh-location__photo" data-reveal="photo">
            <img
              src="/img/about-1254.webp"
              width="1254"
              height="706"
              alt="Walnut desk with a brass lamp and law books in the Marbella office"
             
             
              data-parallax="1"
            />
          </div>
          <div className="kh-location__text" data-reveal="rise">
            <p>
              Our lawyers, property advisers and private client team work from one office in
              Marbella, advising international clients across the Costa del Sol and the rest of
              Spain.
            </p>
            <p className="kh-location__cta">
              <Link className="kh-biglink" to="/contact">
                Explore
                <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d={ARROW_PATH} fill="currentColor" />
                </svg>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

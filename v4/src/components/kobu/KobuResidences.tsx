import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { residences } from '../../data/residences'
import { availabilityLabel } from '../residences/meta'

const ARROW_PATH = 'M9 5V7H15.59L4 18.59L5.41 20L17 8.41V15H19V5H9Z'
const FEATURED = residences
  .filter((residence) => residence.status === 'published' && residence.featured)
  .sort((a, b) => a.featuredRank - b.featuredRank)
  .slice(0, 2)

export default function KobuResidences() {
  return (
    <section className="kh-band kh-residences" id="residences">
      <div className="kh-container kh-residences__inner">
        <header className="kh-residences__head">
          <h2 data-reveal="rise">Residences</h2>
          <p data-reveal="rise" style={{ '--i': 1 } as CSSProperties}>
            Selected villas, apartments and fincas in Marbella and the Costa del Sol, each reviewed
            by our own lawyers before it reaches you.
          </p>
        </header>

        <div className="kh-residences__grid">
          {FEATURED.map((residence, residenceIndex) => (
            <Link
              className="kh-res-card"
              key={residence.slug}
              to={`/residences/${residence.slug}`}
              style={{ '--i': residenceIndex } as CSSProperties}
            >
              <div className="kh-photo kh-res-card__photo" data-reveal="photo">
                <img
                  src={residence.images[0].src}
                  width="960"
                  height="640"
                  alt={residence.images[0].alt}
                 
                 
                  data-parallax="1"
                />
              </div>
              <div className="kh-res-card__caption">
                <div>
                  <h3 className="kh-res-card__title">
                    <span>{residence.title}</span>
                    <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d={ARROW_PATH} fill="currentColor" />
                    </svg>
                  </h3>
                  <p className="kh-mono kh-res-card__meta">
                    {residence.district
                      ? `${residence.area} · ${residence.district}`
                      : residence.area}
                  </p>
                </div>
                <span className="kh-chip">{availabilityLabel(residence.availability)}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="kh-residences__foot" data-reveal="rise">
          <Link className="kh-biglink" to="/residences">
            View All Residences
            <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d={ARROW_PATH} fill="currentColor" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../../data'
import { usePanel } from '../../panel/PanelProvider'

const SHOWN_SERVICES = ['law', 'tax', 'buying', 'home']
const ARROW_PATH = 'M9 5V7H15.59L4 18.59L5.41 20L17 8.41V15H19V5H9Z'

export default function KobuServices() {
  const { openPanel } = usePanel()
  const items = services.filter((item) => SHOWN_SERVICES.includes(item.id))

  return (
    <section className="kh-services" id="services">
      <div className="kh-container kh-services__inner">
        <div className="kh-services__grid">
          <header className="kh-services__head" data-reveal="rise">
            <h2>Services</h2>
            <p>
              Legal and property advice from one team in Marbella: lawyers, property advisers and
              private client specialists working before an offer is made.
            </p>
          </header>

          {items.map((item, itemIndex) => (
            <article
              className={`kh-svc-card kh-svc-card--${itemIndex + 1}`}
              id={item.anchor}
              key={item.id}
              style={{ '--i': itemIndex } as CSSProperties}
              data-reveal="rise"
            >
              <div className="kh-photo kh-svc-card__photo" data-reveal="photo">
                <img
                  src={item.image}
                  width="960"
                  height="1200"
                  alt={item.alt}
                 
                 
                  data-parallax="1"
                />
              </div>
              <div className="kh-svc-card__caption">
                <div className="kh-svc-card__text">
                  <h3 className="kh-svc-card__title">
                    <button
                      className="kh-svc-card__open"
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => openPanel(item.panel)}
                    >
                      <span>{item.title}</span>
                      <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d={ARROW_PATH} fill="currentColor" />
                      </svg>
                    </button>
                  </h3>
                  <p className="kh-mono kh-svc-card__meta">{item.meta}</p>
                </div>
                <span className="kh-chip">Advised by LBA</span>
              </div>
            </article>
          ))}
        </div>

        <div className="kh-services__foot" data-reveal="rise">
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

import { heroSlides, partners, services } from '../../data'

const ARROW_PATH = 'M9 5V7H15.59L4 18.59L5.41 20L17 8.41V15H19V5H9Z'

const slide = heroSlides[0]
const service = services[0]
const person = partners[slide.partner]

export default function KobuHero() {
  return (
    <section className="kh-hero" id="home" aria-label="Legal Boutique Advisers">
      <div className="kh-container kh-hero__inner">
        <div className="kh-photo kh-hero__media" data-reveal="photo">
          <img
            src={service.image}
            width="960"
            height="640"
            alt={service.alt}
            fetchPriority="high"
            data-parallax="1"
          />

          <aside className="kh-hero__partner" aria-label="Who leads this service">
            <div className="kh-hero__person is-active">
              <img src={person.image} width="320" height="400" alt={person.alt} />
              <div className="kh-hero__info">
                <p className="kh-hero__name">{person.name}</p>
                <p className="kh-mono kh-hero__role">{person.role}</p>
                <p className="kh-hero__note">{person.note}</p>
              </div>
            </div>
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
        </div>
      </div>
    </section>
  )
}

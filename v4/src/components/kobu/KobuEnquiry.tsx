import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'

const ARROW_PATH = 'M9 5V7H15.59L4 18.59L5.41 20L17 8.41V15H19V5H9Z'
const GALLERY = [
  {
    src: '/img/team-1254.webp',
    width: 1122,
    height: 1402,
    alt: 'Meeting room with a marble table and shelving in the Marbella office',
    href: '/contact',
  },
  {
    src: '/img/office-despacho.jpg',
    width: 1672,
    height: 941,
    alt: 'Walnut desk with a brass lamp and law books in the Marbella office',
    href: '/contact',
  },
  {
    src: '/img/hero-1672.webp',
    width: 1672,
    height: 757,
    alt: 'Villa terrace with an infinity pool and the sea',
    href: '/residences',
  },
  {
    src: '/img/home-hero.jpg',
    width: 1672,
    height: 941,
    alt: 'Covered lounge beside the pool at sunset',
    href: '/residences',
  },
]

export default function KobuEnquiry() {
  return (
    <section className="kh-band kh-enquiry" id="contact">
      <div className="kh-container kh-enquiry__inner">
        <div className="kh-enquiry__top">
          <div className="kh-enquiry__lead">
            <p className="kh-eyebrow kh-enquiry__eyebrow">Legal Boutique Advisers</p>
            <h2 className="kh-enquiry__statement" data-reveal="rise">
              <span>One team for your legal, property</span>{' '}
              <span className="kh-enquiry__muted">and private client needs in Spain.</span>
            </h2>
          </div>
          <div className="kh-enquiry__cta" data-reveal="rise">
            <Link className="kh-biglink" to="/contact">
              Make an enquiry
              <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d={ARROW_PATH} fill="currentColor" />
              </svg>
            </Link>
          </div>
        </div>

        <p className="kh-mono kh-enquiry__label" data-reveal="rise">
          Selected work
        </p>
        <div className="kh-enquiry__grid">
          {GALLERY.map((tile, tileIndex) => (
            <Link
              className="kh-enquiry__tile"
              key={tile.src}
              to={tile.href}
              style={{ '--i': tileIndex } as CSSProperties}
            >
              <div className="kh-photo kh-enquiry__photo" data-reveal="photo">
                <img
                  src={tile.src}
                  width={tile.width}
                  height={tile.height}
                  alt={tile.alt}
                 
                 
                  data-parallax="1"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

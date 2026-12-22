import { Link } from 'react-router-dom'
import logoMarkRaw from '../../assets/logo-lba-mark.svg?raw'
import { contact, statement } from '../../data'

const FOOTER_LINKS = [
  { label: 'PRIVACY', to: '/privacy' },
  { label: 'TERMS', to: '/terms' },
  { label: 'BRAND GUIDELINES', to: '/brand' },
  { label: 'ADMIN', to: '/admin' },
]

export default function KobuFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="kobu-page kh-footer">
      <div className="kh-container kh-footer__inner">
        <div className="kh-footer__grid">
          <div className="kh-footer__intro">
            <p className="kh-footer__text">
              {statement.text} Office in Marbella: {contact.address[0]}, {contact.address[1]},{' '}
              {contact.address[2]}.
            </p>
            <a
              className="kh-footer__email"
              href={`mailto:${contact.email}?subject=Private%20enquiry`}
            >
              {contact.email}
            </a>
          </div>

          <div className="kh-footer__links">
            <ul className="kh-footer__big-links">
              <li>
                <Link className="kh-footer__big-link" to="/contact">
                  Make an enquiry
                  <span className="kh-footer__arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
              <li>
                <a
                  className="kh-footer__big-link"
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener"
                >
                  WhatsApp
                  <span className="kh-footer__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="kh-footer__mark"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: logoMarkRaw }}
        />
      </div>

      <div className="kh-footer__bottom">
        <div className="kh-container kh-footer__bottom-inner">
          <nav className="kh-footer__legal kh-mono" aria-label="Legal and site links">
            {FOOTER_LINKS.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="kh-footer__copy kh-mono">© {year} Legal Boutique Advisers</p>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'
import logoRaw from '../assets/logo-lba.svg?raw'
import { contact, services } from '../data'
import { usePanel } from '../panel/PanelProvider'
import { Icon } from './ui'

const FIRM_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Team', href: '/#team' },
  { label: 'Home membership', href: '/#membership' },
  { label: 'Journal', href: '/blog' },
]

export default function Footer() {
  const { openPanel } = usePanel()
  return (
    <footer className="footer s-night">
      <div className="container">
        <div className="footer__upper">
          <Link className="brand footer__brand" to="/" aria-label="Legal Boutique Advisers: back to the top">
            <img
              className="brand__logo"
              src="/img/logo-lba.png"
              width="420"
              height="134"
              alt="Legal Boutique Advisers"
             
            />
            <span className="footer__rawmark" hidden dangerouslySetInnerHTML={{ __html: logoRaw }} />
          </Link>
          <p className="footer__tagline">
            Lawyers and private advisers in Marbella, for international clients across Spain.
          </p>
          <Link className="btn btn--light" to="/contact">
            <span className="btn__txt">Make an enquiry</span>
            <span className="btn__arrow" aria-hidden="true">
              <Icon name="i-arrow" />
              <Icon name="i-arrow" />
            </span>
          </Link>
        </div>

        <div className="footer__columns">
          <nav aria-label="Site sections, in the footer">
            <h2 className="label">Firm</h2>
            <ul>
              {FIRM_LINKS.map((item) => (
                <li key={item.label}>
                  {item.href === '/blog' ? (
                    <Link className="footer__link" to="/blog">
                      {item.label}
                    </Link>
                  ) : item.href.startsWith('/#') ? (
                    <a className="footer__link" href={item.href}>
                      {item.label}
                    </a>
                  ) : (
                    <Link className="footer__link" to={item.href}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <Link className="footer__link link-underline" to="/brand/">
                  Brand guidelines
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="label">Services</h2>
            <ul className="footer__areas">
              {services.map((item) => (
                <li key={item.id}>
                  <button
                    className="footer__link"
                    type="button"
                    onClick={() => openPanel(item.panel)}
                    aria-haspopup="dialog"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label">Contact</h2>
            <ul>
              <li>
                <a className="footer__link" href={contact.whatsapp} target="_blank" rel="noopener">
                  WhatsApp
                </a>
              </li>
              <li>
                <a className="footer__link" href={contact.phoneHref}>
                  {contact.phone}
                </a>
              </li>
              <li>
                <a className="footer__link" href={contact.phone2Href}>
                  {contact.phone2}
                </a>
              </li>
              <li>
                <a className="footer__link" href={`mailto:${contact.email}?subject=Private%20enquiry`}>
                  {contact.email}
                </a>
              </li>
              <li>
                <Link className="footer__link" to="/residences">
                  Residences
                </Link>
              </li>
              <li>
                <Link className="footer__link" to="/admin">
                  Admin
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="label">Address</h2>
            <address>
              {contact.address[0]}
              <br />
              {contact.address[1]}
              <br />
              {contact.address[2]}
            </address>
          </div>
        </div>

        <div className="footer__foot">
          <p>
            © Legal Boutique Advisers. All rights reserved. ·{' '}
            <Link className="footer__link" to="/privacy">
              Privacy policy
            </Link>{' '}
            ·{' '}
            <Link className="footer__link" to="/terms">
              Terms
            </Link>
          </p>
          <a className="footer__top" href="/#home">
            <span>Back to top</span>
            <span className="arrow" aria-hidden="true">
              <span className="arrow__ic">
                <Icon name="i-arrow" />
                <Icon name="i-arrow" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'
import { contact, services } from '../data'
import { usePanel } from '../panel/PanelProvider'
import { Icon } from './ui'

export default function Services() {
  const { openPanel } = usePanel()

  return (
    <section className="section stick areas s-night" id="areas" data-link="#areas">
      <div className="container">
        <div className="areas__top">
          <header className="head">
            <p className="label" data-reveal="rise">
              Services
            </p>
            <h2 className="title" data-reveal="lines">
              <span className="l">
                <span>Legal and</span>
              </span>
              <span className="l">
                <span className="dim">property services.</span>
              </span>
            </h2>
          </header>
          <div className="areas__side" data-reveal="rise" style={{ '--i': 3 } as React.CSSProperties}>
            <p className="text">
              The lawyers, the property advisers and the home management team work in the same
              office. You have one person to call, and the lawyers are involved before you make an
              offer.
            </p>
            <p className="label areas__note">
              Based in
              <br />
              Marbella,
              <br />
              across Spain.
            </p>
          </div>
        </div>

        <ul className="areas__list" data-reveal="group">
          {services.map((item) => (
            <li className="area" id={item.anchor} key={item.id} data-arrow>
              <div className="photo area__photo" data-reveal="photo">
                <img
                  src={item.image}
                  width="960"
                  height="640"
                  alt=""
                 
                 
                  data-parallax="1"
                />
              </div>
              <div className="area__body">
                <Icon name={item.icon} className="area__ic" />
                <h3 className="area__name">
                  <button
                    className="area__open group-underline"
                    type="button"
                    onClick={() => openPanel(item.panel)}
                    aria-haspopup="dialog"
                  >
                    {item.titleLines[0]}
                    <br />
                    {item.titleLines[1]}
                  </button>
                </h3>
                <p className="area__txt">{item.text}</p>
                <span className="arrow area__arrow" aria-hidden="true">
                  <span className="arrow__ic">
                    <Icon name="i-arrow" />
                    <Icon name="i-arrow" />
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="actions areas__actions" data-reveal="rise">
          <Link to="/contact" className="btn btn--light">
            <span className="btn__txt">Make an enquiry</span>
            <span className="btn__arrow" aria-hidden="true">
              <Icon name="i-arrow" />
              <Icon name="i-arrow" />
            </span>
          </Link>
          <a className="link link-underline" href={contact.whatsappService} target="_blank" rel="noopener">
            <span className="link__ic" aria-hidden="true">
              <Icon name="i-whatsapp" />
            </span>
            <span className="link__txt">
              Not sure which service you need? Send us a WhatsApp.
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

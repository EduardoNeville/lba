import { Link } from 'react-router-dom'
import { properties } from '../data'
import { usePanel } from '../panel/PanelProvider'
import { Icon } from './ui'

export default function Properties() {
  const { openPanel } = usePanel()

  return (
    <section className="section lba-properties s-paper" id="properties" data-link="#areas">
      <div className="container">
        <div className="lba-properties__top">
          <header className="head">
            <p className="label" data-reveal="rise">
              Residences
            </p>
            <h2 className="title" data-reveal="lines">
              <span className="l">
                <span>Selected homes</span>
              </span>
              <span className="l">
                <span className="dim">on the Costa del Sol.</span>
              </span>
            </h2>
          </header>
          <div className="lba-properties__side" data-reveal="rise" style={{ '--i': 2 } as React.CSSProperties}>
            <p className="text">
              A small, curated collection of villas, apartments and fincas. Each one is reviewed by
              our lawyers before it reaches a client.
            </p>
            <Link to="/residences" className="link group-underline">
              <span className="link__ic" aria-hidden="true">
                <Icon name="i-home" />
              </span>
              <span className="link__txt">View Residences</span>
            </Link>
          </div>
        </div>

        <div className="lba-properties__grid">
          {properties.map((item) => (
            <article className="lba-prop" key={item.id} data-reveal="photo">
              <Link className="photo lba-prop__photo" to={`/residences/${item.slug}`}>
                <img
                  src={item.image}
                  width="960"
                  height="640"
                  alt={item.alt}
                 
                 
                  data-parallax="1"
                />
              </Link>
              <div className="lba-prop__body">
                <div>
                  <p className="label lba-prop__meta">{item.meta}</p>
                  <h3 className="lba-prop__title">
                    <Link className="group-underline" to={`/residences/${item.slug}`}>
                      {item.title}
                    </Link>
                  </h3>
                </div>
                <div className="lba-prop__foot">
                  <span className="lba-prop__price">{item.price}</span>
                  <button
                    className="link group-underline lba-prop__panel"
                    type="button"
                    onClick={() => openPanel(item.panel)}
                    aria-haspopup="dialog"
                  >
                    <span className="link__txt">Residence notes</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { firmPoints } from '../data'
import { Icon } from './ui'

export default function Firm() {
  return (
    <section className="section stick about s-paper" id="about" data-link="#about">
      <div className="container about__grid">
        <div className="about__text" data-stagger>
          <header className="head">
            <p className="label" data-reveal="rise">
              About the firm
            </p>
            <h2 className="title" data-reveal="lines">
              <span className="l">
                <span>Over 25 years</span>
              </span>
              <span className="l">
                <span>of legal advice</span>
              </span>
              <span className="l">
                <span className="dim">in Spain.</span>
              </span>
            </h2>
          </header>
          <p className="text" data-reveal="rise">
            Our lawyers have advised private and international clients in Spain for more than 25
            years, on property, investment, tax and inheritance.
          </p>
          <p className="text" data-reveal="rise">
            Over the years, clients who came to us for legal work began asking for help with their
            properties, their investments and their move to Spain. Today the firm gives legal
            advice, property advice and private client services, and each client deals with one
            point of contact.
          </p>
          <div className="actions" data-reveal="rise">
            <Link className="btn" to="/contact">
              <span className="btn__txt">Make an enquiry</span>
              <span className="btn__arrow" aria-hidden="true">
                <Icon name="i-arrow" />
                <Icon name="i-arrow" />
              </span>
            </Link>
            <a className="link link-underline" href="/#team">
              <span className="link__ic" aria-hidden="true">
                <Icon name="i-people" />
              </span>
              <span className="link__txt">Meet the team</span>
            </a>
          </div>
        </div>

        <div className="about__board">
          <div className="photo about__photo" data-reveal="photo">
            <img
              src="/img/about-1254.webp"
              width="1254"
              height="706"
              alt=""
             
             
              data-parallax="1"
            />
          </div>
        </div>
      </div>

      <div className="container firm-points" data-reveal="group">
        {firmPoints.map((point, pointIndex) => (
          <article className="firm-point" key={point.title}>
            <span className="firm-point__num" aria-hidden="true">
              0{pointIndex + 1}
            </span>
            <h3>{point.title}</h3>
            <p>{point.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

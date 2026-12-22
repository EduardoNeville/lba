import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { Icon } from './ui'

export default function CtaBand() {
  return (
    <section className="lba-cta s-night" id="cta-band">
      <div className="photo lba-cta__bg" aria-hidden="true">
        <img src="/img/contact-1600.webp" alt="" data-parallax="1" />
      </div>
      <div className="container lba-cta__inner">
        <Reveal as="p" className="label lba-cta__eyebrow" variant="rise">
          One firm, one point of contact
        </Reveal>
        <Reveal as="h2" className="title lba-cta__title" variant="lines">
          <span className="l">
            <span>One firm for your legal,</span>
          </span>
          <span className="l">
            <span>property and private</span>
          </span>
          <span className="l">
            <span>client needs in Spain.</span>
          </span>
        </Reveal>
        <Reveal as="div" className="actions lba-cta__actions" variant="rise" delay={2}>
          <Link className="btn btn--light" to="/contact">
            <span className="btn__txt">Discuss a project</span>
            <span className="btn__arrow" aria-hidden="true">
              <Icon name="i-arrow" />
              <Icon name="i-arrow" />
            </span>
          </Link>
          <a className="link link-underline" href="/#team">
            <span className="link__txt">Meet the team</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

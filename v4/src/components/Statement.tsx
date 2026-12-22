import { Link } from 'react-router-dom'
import { statement } from '../data'
import Reveal from './Reveal'
import { Icon } from './ui'

export default function Statement() {
  return (
    <section className="lba-statement s-paper" id="statement" aria-label="The firm in one line">
      <div className="container lba-statement__inner">
        <div className="lba-statement__meta" data-reveal="rise">
          {statement.meta.map((item) => (
            <span className="label" key={item}>
              {item}
            </span>
          ))}
        </div>
        <Reveal as="p" className="lba-statement__text" variant="rise">
          {statement.text}
        </Reveal>
        <Reveal as="div" className="lba-statement__actions" variant="rise" delay={1}>
          <Link to="/contact" className="btn btn--soft">
            <span className="btn__txt">{statement.ctaLabel}</span>
            <span className="btn__arrow" aria-hidden="true">
              <Icon name="i-arrow" />
              <Icon name="i-arrow" />
            </span>
          </Link>
          <a className="link link-underline" href="#areas">
            <span className="link__ic" aria-hidden="true">
              <Icon name="i-doc" />
            </span>
            <span className="link__txt">Explore the services</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

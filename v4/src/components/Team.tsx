import { Link } from 'react-router-dom'
import { teamPartners } from '../data'
import { usePanel } from '../panel/PanelProvider'
import { Icon } from './ui'

export default function Team() {
  const { openPanel } = usePanel()

  return (
    <section className="section team s-paper" id="team" data-link="#about">
      <div className="container team__grid">
        <div className="photo flag team__photo" data-reveal="photo">
          <img
            src="/img/team-1254.webp"
            width="1122"
            height="1402"
            alt=""
           
           
            data-parallax="1"
          />
        </div>

        <div className="team__text" data-stagger>
          <header className="head">
            <p className="label" data-reveal="rise">
              Our team
            </p>
            <h2 className="title" data-reveal="lines">
              <span className="l">
                <span>Meet</span>
              </span>
              <span className="l">
                <span className="dim">the team.</span>
              </span>
            </h2>
          </header>
          <p className="text" data-reveal="rise">
            Marisela Castro Abad founded the firm and leads the legal work. She has advised private
            and international clients in Spain for more than 25 years, mainly on real estate,
            investment and tax.
          </p>
          <p className="text" data-reveal="rise">
            Esther Neville leads property and private client advice. José Luis Díaz Vázquez advises
            on employment law, Galina Dimitrova Nencheva runs client services, and architect
            Bettina R. Lindstrøm works with clients on renovations and new builds.
          </p>
          <div className="actions" data-reveal="rise">
            <Link to="/contact" className="btn">
              <span className="btn__txt">Talk to the team</span>
              <span className="btn__arrow" aria-hidden="true">
                <Icon name="i-arrow" />
                <Icon name="i-arrow" />
              </span>
            </Link>
            <a className="link group-underline" href="/#areas">
              <span className="link__ic" aria-hidden="true">
                <Icon name="i-doc" />
              </span>
              <span className="link__txt">View our services</span>
            </a>
          </div>
        </div>

        <ul className="team__partners" data-reveal="group">
          {teamPartners.map((member) => (
            <li className="glass" key={member.panel}>
              <h3 className="label">{member.name}</h3>
              <p>{member.text}</p>
              <button
                className="team__open group-underline"
                type="button"
                onClick={() => openPanel(member.panel)}
                aria-haspopup="dialog"
              >
                Read more
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

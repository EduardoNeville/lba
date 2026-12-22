import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { teamMembers } from '../../data'
import { usePanel } from '../../panel/PanelProvider'

const ARROW_PATH = 'M9 5V7H15.59L4 18.59L5.41 20L17 8.41V15H19V5H9Z'

export default function KobuTeam() {
  const { openPanel } = usePanel()

  return (
    <section className="kh-services kh-team" id="team">
      <div className="kh-container kh-services__inner">
        <div className="kh-services__grid">
          <header className="kh-services__head" data-reveal="rise">
            <h2>Team</h2>
            <p>
              Lawyers, property advisers and private client specialists working together as one
              team, so every part of your plans in Spain is handled end to end.
            </p>
          </header>

          {teamMembers.map((member, memberIndex) => (
            <article
              className={`kh-svc-card kh-team-card kh-svc-card--${memberIndex + 1}`}
              key={member.id}
              style={{ '--i': memberIndex } as CSSProperties}
              data-reveal="rise"
            >
              <div className="kh-photo kh-svc-card__photo" data-reveal="photo">
                <img
                  src={member.image}
                  width="960"
                  height="1200"
                  alt={member.alt}
                  data-parallax="1"
                />
              </div>
              <div className="kh-svc-card__caption">
                <div className="kh-svc-card__text">
                  <h3 className="kh-svc-card__title">
                    <button
                      className="kh-svc-card__open"
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => openPanel(member.panel)}
                    >
                      <span>{member.name}</span>
                      <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d={ARROW_PATH} fill="currentColor" />
                      </svg>
                    </button>
                  </h3>
                  <p className="kh-mono kh-svc-card__meta">{member.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="kh-services__foot" data-reveal="rise">
          <Link className="kh-biglink" to="/contact">
            Talk to the team
            <svg className="kh-diag" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d={ARROW_PATH} fill="currentColor" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

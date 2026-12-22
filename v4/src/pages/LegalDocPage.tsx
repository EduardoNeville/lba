import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const COPY = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy policy',
    intro:
      'Legal Boutique Advisers respects your privacy. This policy explains what personal data we collect through this website and how we use it.',
    sections: [
      {
        heading: 'Who we are',
        body: 'Legal Boutique Advisers is a boutique law firm, real estate agency and property management company based at Calle Nuestra Señora de Gracia, 26, Bajo, Marbella, Málaga, Spain. You can contact us at info@legalboutiqueadvisers.com.',
      },
      {
        heading: 'What we collect',
        body: 'When you send an enquiry we collect your name, email, phone number if you provide it, country and the details of your message. We use this information only to answer your enquiry and to manage the matter you ask us about.',
      },
      {
        heading: 'How we use it',
        body: 'We do not sell your personal data. We share it only with professional advisers and service providers who help us run the firm, and only where the law requires it or where you ask us to act for you.',
      },
      {
        heading: 'Your rights',
        body: 'You may ask for access to the personal data we hold about you, ask us to correct it or ask us to delete it. Write to info@legalboutiqueadvisers.com and we will respond within the period required by law.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of use',
    intro:
      'These terms govern the use of the Legal Boutique Advisers website. By browsing this site you accept them.',
    sections: [
      {
        heading: 'Information on this site',
        body: 'The content of this website is provided for general information only. It is not legal, tax or investment advice and does not create a client relationship. Every matter depends on its facts, and advice should be taken before acting.',
      },
      {
        heading: 'Intellectual property',
        body: 'The Legal Boutique Advisers name, logo, text, photographs and layout of this site belong to Legal Boutique Advisers or are used with permission. You may not reproduce them without written consent, except for personal or editorial reference.',
      },
      {
        heading: 'Links and availability',
        body: 'We aim to keep this site available and accurate, but we do not guarantee that it is free from errors or interruption. Links to third-party sites are provided for convenience and we are not responsible for their content.',
      },
      {
        heading: 'Governing law',
        body: 'These terms are governed by Spanish law. Any dispute relating to the site will be submitted to the courts of Marbella, Spain.',
      },
    ],
  },
} as const

export default function LegalDocPage({ doc }: { doc: 'privacy' | 'terms' }) {
  const copy = COPY[doc]
  useEffect(() => {
    document.title = `${copy.title} · Legal Boutique Advisers`
  }, [copy])
  return (
    <article className="legal-page s-paper">
      <div className="container legal-page__container">
        <p className="page-eyebrow label">{copy.eyebrow}</p>
        <h1 className="title page-title">{copy.title}</h1>
        <p className="page-lede text">{copy.intro}</p>
        <div className="legal-prose">
          {copy.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
        <div className="actions legal-page__actions">
          <Link className="btn" to="/contact">
            <span className="btn__txt">Make a private enquiry</span>
          </Link>
          <Link className="link group-underline" to="/">
            <span className="link__txt">Back to the homepage</span>
          </Link>
        </div>
      </div>
    </article>
  )
}

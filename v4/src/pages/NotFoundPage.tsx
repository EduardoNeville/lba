import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="lba-notfound s-paper">
      <div className="container">
        <p className="page-eyebrow label">404</p>
        <h1 className="title page-title">This page could not be found.</h1>
        <p className="page-lede text">
          The address may have changed, or the page is no longer here. Start again from the
          homepage or speak with the team.
        </p>
        <div className="actions">
          <Link className="btn" to="/">
            <span className="btn__txt">Back to the homepage</span>
          </Link>
          <Link className="link group-underline" to="/contact">
            <span className="link__txt">Contact the firm</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { contact, CONTACT_INTERESTS } from '../data'
import { submitEnquiry } from '../lib/api'
import { Icon } from '../components/ui'

type Status = 'idle' | 'sending' | 'success' | 'error'

const INTEREST_PARAM: Record<string, string> = {
  residence: 'Residences',
  residences: 'Residences',
  legal: 'Legal & Tax',
  tax: 'Legal & Tax',
  property: 'Real Estate',
  'private-client': 'Private Client Services',
}

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const subject = searchParams.get('subject') || ''
  const interestParam = searchParams.get('interest') || ''
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    interest: INTEREST_PARAM[interestParam] || 'General enquiry',
    message: subject ? `I would like to ask about ${subject}.\n\n` : '',
    consent: false,
  })

  useEffect(() => {
    document.title = 'Contact · Legal Boutique Advisers'
    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute(
      'content',
      'Make a private enquiry with Legal Boutique Advisers in Marbella. Every enquiry is read by an adviser and treated with discretion.'
    )
  }, [])

  useEffect(() => {
    if (subject) {
      setForm((current) => ({
        ...current,
        message: current.message || `I would like to ask about ${subject}.\n\n`,
      }))
    }
  }, [subject])

  const update = (key: keyof typeof form, value: string | boolean) =>
    setForm((current) => ({ ...current, [key]: value }))

  const canSend = useMemo(
    () =>
      form.name.trim().length > 1 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&
      form.message.trim().length > 5 &&
      form.consent,
    [form]
  )

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!canSend) {
      setStatus('error')
      setError('Please complete your name, email, message and consent before sending.')
      return
    }
    setStatus('sending')
    setError('')
    try {
      const result = await submitEnquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        country: form.country.trim() || undefined,
        interest: form.interest,
        subject: subject || undefined,
        message: form.message.trim(),
        consent: form.consent,
      })
      setReference(result.id)
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'We could not send your enquiry. Please try again.')
    }
  }

  return (
    <section className="contact-page contact-page--full s-paper">
      <div className="container">
        <header className="page-head" data-reveal="rise">
          <p className="page-eyebrow label">Contact</p>
          <h1 className="title page-title">Make a private enquiry.</h1>
          <p className="page-lede text">
            Send a message and we will reply within one working day. Tell us briefly what you need
            and where in Spain the property or the matter is. Every enquiry is handled in
            confidence by one point of contact.
          </p>
        </header>

        {status === 'success' && (
          <div className="contact-success glass" role="status" aria-live="polite">
            <span className="contact-success__badge">Enquiry received</span>
            <h2>Thank you. Your enquiry is with our team.</h2>
            <p>
              We will reply within one working day. Your reference is <strong>{reference}</strong>.
              If your matter is urgent, call the office on {contact.phone}.
            </p>
            <div className="actions">
              <Link className="btn" to="/">
                <span className="btn__txt">Back to the website</span>
              </Link>
              <button
                className="link group-underline"
                type="button"
                onClick={() => {
                  setStatus('idle')
                  setForm({
                    name: '',
                    email: '',
                    phone: '',
                    country: '',
                    interest: 'General enquiry',
                    message: '',
                    consent: false,
                  })
                }}
              >
                <span className="link__txt">Send another enquiry</span>
              </button>
            </div>
          </div>
        )}

        <div className="contact-form-grid">
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <fieldset className="contact-interests">
              <legend className="label">I am interested in</legend>
              <div className="contact-interest-grid">
                {CONTACT_INTERESTS.map((interest) => (
                  <label
                    className={`contact-interest${form.interest === interest ? ' active' : ''}`}
                    key={interest}
                  >
                    <input
                      type="radio"
                      name="interest"
                      value={interest}
                      checked={form.interest === interest}
                      onChange={() => update('interest', interest)}
                    />
                    <span>{interest}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {subject && (
              <p className="contact-subject">
                Subject: <strong>{subject}</strong>
              </p>
            )}

            <div className="contact-fields">
              <label className="contact-field">
                <span className="label">Full name *</span>
                <input
                  className="contact-input"
                  name="name"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                />
              </label>
              <label className="contact-field">
                <span className="label">Email *</span>
                <input
                  className="contact-input"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                />
              </label>
              <label className="contact-field">
                <span className="label">Phone</span>
                <input
                  className="contact-input"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                />
              </label>
              <label className="contact-field">
                <span className="label">Country</span>
                <input
                  className="contact-input"
                  name="country"
                  autoComplete="country-name"
                  value={form.country}
                  onChange={(event) => update('country', event.target.value)}
                />
              </label>
            </div>

            <label className="contact-field contact-field--message">
              <span className="label">How can we assist you? *</span>
              <textarea
                className="contact-input contact-textarea"
                name="message"
                rows={6}
                required
                value={form.message}
                onChange={(event) => update('message', event.target.value)}
              />
            </label>

            <label className="contact-consent">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(event) => update('consent', event.target.checked)}
              />
              <span>
                I agree to be contacted about this enquiry. Read our{' '}
                <Link className="link-underline" to="/privacy">
                  privacy policy
                </Link>
                .
              </span>
            </label>

            {status === 'error' && (
              <p className="contact-error" role="alert">
                {error}
              </p>
            )}

            <div className="actions contact-submit">
              <button className="btn" type="submit" disabled={status === 'sending'}>
                <span className="btn__txt">
                  {status === 'sending' ? 'Sending...' : 'Send enquiry'}
                </span>
                <span className="btn__arrow" aria-hidden="true">
                  <Icon name="i-arrow" />
                  <Icon name="i-arrow" />
                </span>
              </button>
              <span className="contact-submit__note">
                We reply within one working day. No call centre and no handovers.
              </span>
            </div>
          </form>

          <aside className="contact-aside">
            <div className="photo contact-aside__photo" data-reveal="photo">
              <img
                src="/img/contact-1600.webp"
                width="1600"
                height="1201"
                alt=""
               
               
                data-parallax="1"
              />
            </div>
            <div className="contact-card glass">
              <p className="label">Direct</p>
              <h2>Speak with us in confidence.</h2>
              <p>
                Your enquiry is confidential and will be read by one adviser who follows it from
                the first message to the end.
              </p>
              <ul className="contact-card__list">
                <li>
                  <span className="label">Email</span>
                  <a className="footer__link" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </li>
                <li>
                  <span className="label">Phone</span>
                  <a className="footer__link" href={contact.phoneHref}>
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <span className="label">WhatsApp</span>
                  <a className="footer__link" href={contact.whatsapp} target="_blank" rel="noopener">
                    {contact.phone2}
                  </a>
                </li>
                <li>
                  <span className="label">Office</span>
                  <span>
                    {contact.address[0]}
                    <br />
                    {contact.address[1]}, {contact.address[2]}
                  </span>
                </li>
                <li>
                  <span className="label">Hours</span>
                  <span>{contact.hours}</span>
                </li>
              </ul>
              <a className="btn btn--soft contact__map" href={contact.mapUrl} target="_blank" rel="noopener">
                <span className="btn__txt">View on map</span>
                <span className="btn__arrow" aria-hidden="true">
                  <Icon name="i-arrow" />
                  <Icon name="i-arrow" />
                </span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

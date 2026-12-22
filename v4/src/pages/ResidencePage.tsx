import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPublishedResidence } from '../lib/api'
import type { Residence } from '../data/residences'
import { ResidenceGallery } from '../components/residences/ResidenceGallery'
import { availabilityLabel, areaLabel, typeLabel } from '../components/residences/meta'
import { formatPrice } from '../lib/format'
import { renderMarkdown } from '../lib/markdown'
import { Icon } from '../components/ui'

export default function ResidencePage() {
  const { slug = '' } = useParams()
  const [residence, setResidence] = useState<Residence | null | undefined>(undefined)

  useEffect(() => {
    let active = true
    getPublishedResidence(slug).then((result) => {
      if (!active) return
      setResidence(result)
      if (result) {
        document.title = `${result.title} · Legal Boutique Advisers`
        let meta = document.querySelector('meta[name="description"]')
        if (!meta) {
          meta = document.createElement('meta')
          meta.setAttribute('name', 'description')
          document.head.appendChild(meta)
        }
        meta.setAttribute('content', result.excerpt)
      }
    })
    return () => {
      active = false
    }
  }, [slug])

  if (residence === undefined) {
    return (
      <section className="res-page residence-page s-paper">
        <div className="container">
          <p className="res-status">Loading residence...</p>
        </div>
      </section>
    )
  }

  if (residence === null) {
    return (
      <section className="res-page residence-page s-paper">
        <div className="container residence-missing">
          <p className="page-eyebrow label">Residences</p>
          <h1 className="title page-title">Residence not found.</h1>
          <p className="page-lede text">
            This residence may have been sold or withdrawn. Browse the current collection or ask
            us to search privately.
          </p>
          <div className="actions">
            <Link className="btn" to="/residences">
              <span className="btn__txt">Browse residences</span>
            </Link>
            <Link className="link group-underline" to="/contact">
              <span className="link__txt">Make a private enquiry</span>
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <article className="res-page residence-page s-paper">
      <div className="container residence-top">
        <div className="residence-gallery-wrap" data-reveal="photo">
          <ResidenceGallery images={residence.images} title={residence.title} />
        </div>
        <aside className="residence-summary" data-reveal="rise">
          <p className="label residence-ref">
            {residence.refCode} · {typeLabel(residence.type)} · {availabilityLabel(residence.availability)}
          </p>
          <h1 className="title residence-title">{residence.title}</h1>
          <p className="residence-area">
            <Icon name="i-pin" />
            {areaLabel(residence)}
          </p>
          <p className="residence-price">{formatPrice(residence.price, residence.priceLabel)}</p>
          <p className="text residence-excerpt">{residence.excerpt}</p>
          <dl className="residence-specs">
            {residence.beds !== undefined && (
              <div><dt className="label">Bedrooms</dt><dd>{residence.beds}</dd></div>
            )}
            {residence.baths !== undefined && (
              <div><dt className="label">Bathrooms</dt><dd>{residence.baths}</dd></div>
            )}
            {residence.buildArea !== undefined && (
              <div><dt className="label">Built</dt><dd>{residence.buildArea} m²</dd></div>
            )}
            {residence.terraceArea !== undefined && (
              <div><dt className="label">Terrace</dt><dd>{residence.terraceArea} m²</dd></div>
            )}
            {residence.plotArea !== undefined && residence.plotArea > 0 && (
              <div><dt className="label">Plot</dt><dd>{residence.plotArea.toLocaleString('en-GB')} m²</dd></div>
            )}
            {residence.yearBuilt !== undefined && (
              <div><dt className="label">Built</dt><dd>{residence.yearBuilt}</dd></div>
            )}
          </dl>
          <div className="actions residence-actions">
            <Link
              className="btn"
              to={`/contact?interest=residence&subject=${encodeURIComponent(`${residence.refCode} · ${residence.title}`)}`}
            >
              <span className="btn__txt">Enquire about this residence</span>
              <span className="btn__arrow" aria-hidden="true">
                <Icon name="i-arrow" />
                <Icon name="i-arrow" />
              </span>
            </Link>
            <Link className="link group-underline" to="/residences">
              <span className="link__txt">Back to residences</span>
            </Link>
          </div>
        </aside>
      </div>

      <div className="container residence-detail">
        <div className="residence-prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(residence.description) }} />
        <aside className="residence-features glass">
          <p className="label">Features</p>
          <ul>
            {residence.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p className="label residence-ref">Reference {residence.refCode}</p>
        </aside>
      </div>
    </article>
  )
}

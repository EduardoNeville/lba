import { Link } from 'react-router-dom'
import type { Residence } from '../../data/residences'
import { formatPrice } from '../../lib/format'
import { availabilityLabel, areaLabel, typeLabel } from './meta'
import { Icon } from '../ui'

export function PropertyCard({ residence }: { residence: Residence }) {
  const cover = residence.images[0]
  return (
    <article className="res-card">
      <Link className="photo res-card__media" to={`/residences/${residence.slug}`}>
        {cover && (
          <img
            src={cover.src}
            alt={cover.alt}
           
           
            data-parallax="1"
          />
        )}
        <span className={`res-card__badge res-card__badge--${residence.availability}`}>
          {availabilityLabel(residence.availability)}
        </span>
      </Link>
      <div className="res-card__body">
        <p className="label res-card__meta">
          {typeLabel(residence.type)} · {areaLabel(residence)}
        </p>
        <h3 className="res-card__title">
          <Link to={`/residences/${residence.slug}`}>{residence.title}</Link>
        </h3>
        <p className="res-card__excerpt">{residence.excerpt}</p>
        <dl className="res-card__specs">
          {residence.beds !== undefined && (
            <div>
              <dt>Beds</dt>
              <dd>{residence.beds}</dd>
            </div>
          )}
          {residence.baths !== undefined && (
            <div>
              <dt>Baths</dt>
              <dd>{residence.baths}</dd>
            </div>
          )}
          {residence.buildArea !== undefined && (
            <div>
              <dt>Built</dt>
              <dd>{residence.buildArea} m²</dd>
            </div>
          )}
        </dl>
        <div className="res-card__foot">
          <span className="res-card__price">
            {formatPrice(residence.price, residence.priceLabel)}
          </span>
          <Link className="link group-underline" to={`/residences/${residence.slug}`}>
            <span className="link__txt">View residence</span>
            <span className="res-card__arrow" aria-hidden="true">
              <Icon name="i-arrow" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default PropertyCard

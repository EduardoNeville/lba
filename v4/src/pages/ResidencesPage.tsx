import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getPublishedResidences } from '../lib/api'
import type { Residence } from '../data/residences'
import { PropertyCard } from '../components/residences/PropertyCard'
import {
  DEFAULT_FILTERS,
  filterResidences,
  type ResidenceFilters,
} from '../components/residences/filters'
import { PROPERTY_AREAS, PROPERTY_TYPES, TYPE_LABELS } from '../components/residences/meta'
import { Icon } from '../components/ui'

function setPageMeta(title: string, description: string) {
  document.title = title
  let meta = document.querySelector('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', 'description')
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', description)
}

export default function ResidencesPage() {
  const [searchParams] = useSearchParams()
  const [residences, setResidences] = useState<Residence[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [filters, setFilters] = useState<ResidenceFilters>({
    ...DEFAULT_FILTERS,
    type: searchParams.get('type') || DEFAULT_FILTERS.type,
    area: searchParams.get('area') || DEFAULT_FILTERS.area,
    query: searchParams.get('q') || '',
  })

  useEffect(() => {
    setPageMeta(
      'Residences · Legal Boutique Advisers',
      'Selected residences in Marbella and the Costa del Sol, reviewed by our own lawyers and property advisers.'
    )
    let active = true
    getPublishedResidences()
      .then((list) => {
        if (active) setResidences(list)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(
    () => (residences ? filterResidences(residences, filters) : []),
    [residences, filters]
  )

  const update = <K extends keyof ResidenceFilters>(key: K, value: ResidenceFilters[K]) => {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  return (
    <>
      <section className="res-page residences-hero s-paper">
        <div className="container">
          <header className="page-head" data-reveal="rise">
            <p className="page-eyebrow label">Residences</p>
            <h1 className="title page-title">
              <span className="l">
                <span>Selected residences in</span>
              </span>
              <span className="l">
                <span>Marbella and the Costa</span>
              </span>
              <span className="l">
                <span className="dim">del Sol.</span>
              </span>
            </h1>
            <p className="page-lede text">
              A curated portfolio of villas, apartments and fincas, chosen for their setting,
              build quality and value. Every residence is reviewed by our own lawyers and property
              advisers, so you see the documents, the numbers and the risks before you commit.
            </p>
          </header>
        </div>
      </section>

      <section className="res-page residences-listing s-paper">
        <div className="container">
          <form
            className="res-filters residence-search"
            onSubmit={(event) => event.preventDefault()}
            aria-label="Filter residences"
          >
            <label className="res-field res-field--search">
              <span className="label">Search</span>
              <input
                className="res-input"
                type="search"
                placeholder="Title, area, district or reference"
                value={filters.query}
                onChange={(event) => update('query', event.target.value)}
              />
            </label>
            <label className="res-field">
              <span className="label">Area</span>
              <select
                className="res-input"
                value={filters.area}
                onChange={(event) => update('area', event.target.value)}
              >
                <option>All areas</option>
                {PROPERTY_AREAS.map((area) => (
                  <option key={area}>{area}</option>
                ))}
              </select>
            </label>
            <label className="res-field">
              <span className="label">Type</span>
              <select
                className="res-input residence-type"
                value={filters.type}
                onChange={(event) => update('type', event.target.value)}
              >
                <option>All types</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {TYPE_LABELS[type]}
                  </option>
                ))}
              </select>
            </label>
            <label className="res-field">
              <span className="label">Operation</span>
              <select
                className="res-input"
                value={filters.operation}
                onChange={(event) => update('operation', event.target.value)}
              >
                <option>All operations</option>
                <option value="sale">For sale</option>
                <option value="rent">For rent</option>
              </select>
            </label>
            <label className="res-field">
              <span className="label">Availability</span>
              <select
                className="res-input"
                value={filters.availability}
                onChange={(event) => update('availability', event.target.value)}
              >
                <option>All availability</option>
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="sold">Sold</option>
              </select>
            </label>
            <label className="res-field">
              <span className="label">Sort</span>
              <select
                className="res-input"
                value={filters.sort}
                onChange={(event) =>
                  update('sort', event.target.value as ResidenceFilters['sort'])
                }
              >
                <option value="featured">Featured</option>
                <option value="price-desc">Price, high to low</option>
                <option value="price-asc">Price, low to high</option>
                <option value="recent">Recently added</option>
              </select>
            </label>
          </form>

          <div className="res-results-bar">
            <span className="label">
              {residences === null
                ? 'Loading residences'
                : `${filtered.length} residence${filtered.length === 1 ? '' : 's'}`}
            </span>
            {filters.query || filters.area !== 'All areas' || filters.type !== 'All types' ? (
              <button
                className="link group-underline"
                type="button"
                onClick={() => setFilters(DEFAULT_FILTERS)}
              >
                <span className="link__txt">Clear filters</span>
              </button>
            ) : null}
          </div>

          {failed && (
            <p className="res-status">
              We could not load the residences right now. Please try again shortly.
            </p>
          )}
          {residences === null && !failed && <p className="res-status">Loading selected residences...</p>}
          {residences !== null && filtered.length > 0 && (
            <div className="res-grid">
              {filtered.map((residence) => (
                <PropertyCard key={residence.slug} residence={residence} />
              ))}
            </div>
          )}
          {residences !== null && filtered.length === 0 && !failed && (
            <div className="res-empty">
              <p className="label">No match</p>
              <h2>No residences match those filters.</h2>
              <p className="text">
                Adjust the search or tell us what you are looking for. We also source homes that
                are never publicly marketed.
              </p>
              <div className="actions">
                <button
                  className="btn"
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                >
                  <span className="btn__txt">Clear filters</span>
                </button>
                <Link className="link group-underline" to="/contact">
                  <span className="link__txt">Make a private enquiry</span>
                </Link>
              </div>
            </div>
          )}

          <div className="page-cta glass">
            <div>
              <p className="label">Private enquiries</p>
              <h2>Looking for something specific? We can search on your behalf.</h2>
            </div>
            <Link className="btn" to="/contact">
              <span className="btn__txt">Make a private enquiry</span>
              <span className="btn__arrow" aria-hidden="true">
                <Icon name="i-arrow" />
                <Icon name="i-arrow" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

import { useEffect, useState, type FormEvent } from 'react'
import {
  adminCreateResidence,
  adminUpdateResidence,
  adminDeleteResidence,
  getPublishedResidences,
} from '../../lib/api'
import { slugify } from '../../lib/format'
import type { Residence } from '../../data/residences'
import { PROPERTY_AREAS, PROPERTY_FEATURES, PROPERTY_TYPES } from '../residences/meta'
import { AdminField, AdminNotice, AdminPanel } from './ui'
import ImageManager from './ImageManager'

const EMPTY = {
  slug: '',
  refCode: 'LBA-',
  title: '',
  excerpt: '',
  description: '',
  area: 'Marbella',
  district: '',
  type: 'villa',
  operation: 'sale',
  availability: 'available',
  price: '',
  priceLabel: '',
  beds: '',
  baths: '',
  buildArea: '',
  terraceArea: '',
  plotArea: '',
  yearBuilt: '',
  features: [] as string[],
  images: [] as string[],
  status: 'published' as 'draft' | 'published',
}

export default function ResidencesManager() {
  const [form, setForm] = useState(EMPTY)
  const [residences, setResidences] = useState<Residence[]>([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const refresh = () => {
    getPublishedResidences().then(setResidences).catch(() => undefined)
  }

  useEffect(() => {
    refresh()
  }, [])

  const update = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((current) => ({ ...current, [key]: value }))

  const toggleFeature = (feature: string) => {
    setForm((current) => ({
      ...current,
      features: current.features.includes(feature)
        ? current.features.filter((item) => item !== feature)
        : [...current.features, feature],
    }))
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setMessage('')
    setError('')
    if (!form.title.trim()) {
      setError('A title is required.')
      return
    }
    setBusy(true)
    try {
      const slug = form.slug || slugify(form.title)
      const payload = {
        slug,
        refCode: form.refCode.trim() || 'LBA',
        title: form.title.trim(),
        excerpt: form.excerpt.trim(),
        description: form.description.trim(),
        area: form.area,
        district: form.district.trim() || undefined,
        type: form.type as Residence['type'],
        operation: form.operation as Residence['operation'],
        availability: form.availability as Residence['availability'],
        price: form.price === '' ? null : Number(form.price),
        priceLabel: form.priceLabel === '' ? null : form.priceLabel,
        beds: form.beds === '' ? undefined : Number(form.beds),
        baths: form.baths === '' ? undefined : Number(form.baths),
        buildArea: form.buildArea === '' ? undefined : Number(form.buildArea),
        terraceArea: form.terraceArea === '' ? undefined : Number(form.terraceArea),
        plotArea: form.plotArea === '' ? undefined : Number(form.plotArea),
        yearBuilt: form.yearBuilt === '' ? undefined : Number(form.yearBuilt),
        features: form.features,
        images: form.images.map((src) => ({ src, alt: form.title })),
        status: form.status,
        featured: false,
        featuredRank: 100,
      }
      const existing = residences.some((residence) => residence.slug === slug)
      if (existing) await adminUpdateResidence(slug, payload)
      else await adminCreateResidence(payload)
      setMessage('Residence saved.')
      refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the residence.')
    } finally {
      setBusy(false)
    }
  }

  const remove = async (slug: string) => {
    setError('')
    try {
      await adminDeleteResidence(slug)
      setMessage('Residence deleted.')
      refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete the residence.')
    }
  }

  return (
    <AdminPanel title="Residences">
      <form className="admin-form" onSubmit={save}>
        <div className="admin-form__grid">
          <AdminField label="Title">
            <input className="admin-input" value={form.title} onChange={(event) => update('title', event.target.value)} required />
          </AdminField>
          <AdminField label="Slug">
            <input className="admin-input" value={form.slug} onChange={(event) => update('slug', event.target.value)} placeholder={form.title ? slugify(form.title) : 'residence-slug'} />
          </AdminField>
          <AdminField label="Reference">
            <input className="admin-input" value={form.refCode} onChange={(event) => update('refCode', event.target.value)} />
          </AdminField>
          <AdminField label="Area">
            <select className="admin-select" value={form.area} onChange={(event) => update('area', event.target.value)}>
              {PROPERTY_AREAS.map((area) => (
                <option key={area}>{area}</option>
              ))}
            </select>
          </AdminField>
          <AdminField label="District">
            <input className="admin-input" value={form.district} onChange={(event) => update('district', event.target.value)} />
          </AdminField>
          <AdminField label="Type">
            <select className="admin-select" value={form.type} onChange={(event) => update('type', event.target.value)}>
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </AdminField>
          <AdminField label="Operation">
            <select className="admin-select" value={form.operation} onChange={(event) => update('operation', event.target.value)}>
              <option value="sale">Sale</option>
              <option value="rent">Rent</option>
            </select>
          </AdminField>
          <AdminField label="Availability">
            <select className="admin-select" value={form.availability} onChange={(event) => update('availability', event.target.value)}>
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </AdminField>
          <AdminField label="Price (EUR)">
            <input className="admin-input" type="number" value={form.price} onChange={(event) => update('price', event.target.value)} />
          </AdminField>
          <AdminField label="Price label">
            <select className="admin-select" value={form.priceLabel} onChange={(event) => update('priceLabel', event.target.value)}>
              <option value="">Fixed</option>
              <option value="fixed">Fixed</option>
              <option value="from">From</option>
              <option value="reduced">Reduced</option>
            </select>
          </AdminField>
          <AdminField label="Beds">
            <input className="admin-input" type="number" value={form.beds} onChange={(event) => update('beds', event.target.value)} />
          </AdminField>
          <AdminField label="Baths">
            <input className="admin-input" type="number" value={form.baths} onChange={(event) => update('baths', event.target.value)} />
          </AdminField>
          <AdminField label="Built m²">
            <input className="admin-input" type="number" value={form.buildArea} onChange={(event) => update('buildArea', event.target.value)} />
          </AdminField>
          <AdminField label="Terrace m²">
            <input className="admin-input" type="number" value={form.terraceArea} onChange={(event) => update('terraceArea', event.target.value)} />
          </AdminField>
          <AdminField label="Plot m²">
            <input className="admin-input" type="number" value={form.plotArea} onChange={(event) => update('plotArea', event.target.value)} />
          </AdminField>
          <AdminField label="Year built">
            <input className="admin-input" type="number" value={form.yearBuilt} onChange={(event) => update('yearBuilt', event.target.value)} />
          </AdminField>
          <AdminField label="Status">
            <select className="admin-select" value={form.status} onChange={(event) => update('status', event.target.value as 'draft' | 'published')}>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </AdminField>
        </div>
        <AdminField label="Excerpt">
          <textarea className="admin-textarea" rows={2} value={form.excerpt} onChange={(event) => update('excerpt', event.target.value)} />
        </AdminField>
        <AdminField label="Description (Markdown)">
          <textarea className="admin-textarea admin-textarea--code" rows={8} value={form.description} onChange={(event) => update('description', event.target.value)} />
        </AdminField>
        <div className="admin-features">
          <span className="admin-label">Features</span>
          <div className="admin-features__grid">
            {PROPERTY_FEATURES.map((feature) => (
              <label className="admin-checkbox" key={feature}>
                <input type="checkbox" checked={form.features.includes(feature)} onChange={() => toggleFeature(feature)} />
                <span>{feature}</span>
              </label>
            ))}
          </div>
        </div>
        <AdminField label="Images">
          <ImageManager images={form.images} onChange={(next) => update('images', next)} />
        </AdminField>
        <div className="admin-form__actions">
          <button className="admin-btn admin-btn--primary" type="submit" disabled={busy}>
            {busy ? 'Saving...' : 'Save residence'}
          </button>
        </div>
        {message && <AdminNotice tone="success">{message}</AdminNotice>}
        {error && <AdminNotice tone="error">{error}</AdminNotice>}
      </form>

      <ul className="admin-list">
        {residences.map((residence) => (
          <li key={residence.slug} className="admin-list__row">
            <div>
              <strong>{residence.title}</strong>
              <span className="admin-meta">
                {residence.refCode} · {residence.area}
              </span>
            </div>
            <div className="admin-list__actions">
              <button
                className="admin-textbtn"
                type="button"
                onClick={() => {
                  setForm({
                    slug: residence.slug,
                    refCode: residence.refCode,
                    title: residence.title,
                    excerpt: residence.excerpt,
                    description: residence.description,
                    area: residence.area,
                    district: residence.district || '',
                    type: residence.type,
                    operation: residence.operation,
                    availability: residence.availability,
                    price: residence.price !== null && residence.price !== undefined ? String(residence.price) : '',
                    priceLabel: residence.priceLabel || '',
                    beds: residence.beds !== undefined ? String(residence.beds) : '',
                    baths: residence.baths !== undefined ? String(residence.baths) : '',
                    buildArea: residence.buildArea !== undefined ? String(residence.buildArea) : '',
                    terraceArea: residence.terraceArea !== undefined ? String(residence.terraceArea) : '',
                    plotArea: residence.plotArea !== undefined ? String(residence.plotArea) : '',
                    yearBuilt: residence.yearBuilt !== undefined ? String(residence.yearBuilt) : '',
                    features: residence.features,
                    images: residence.images.map((image) => image.src),
                    status: 'published',
                  })
                }}
              >
                Edit
              </button>
              <button className="admin-textbtn admin-textbtn--danger" type="button" onClick={() => remove(residence.slug)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </AdminPanel>
  )
}

import { posts as seedPosts, type Post } from '../data/posts'
import { residences as seedResidences, type Residence } from '../data/residences'
import { formatDate, readTime, slugify } from './format'

const API_BASE = '/api'
const TOKEN_KEY = 'lba-admin-token'

export type PostInput = {
  slug?: string
  title: string
  excerpt: string
  topic?: string
  body: string
  status?: 'draft' | 'published'
  cover?: string
  coverImageUrl?: string
}

export type ResidenceInput = Partial<Omit<Residence, 'images' | 'priceLabel'>> & {
  title: string
  description?: string
  descriptionMarkdown?: string
  priceLabel?: Residence['priceLabel'] | string | null
  images?: Array<{ src: string; alt: string } | string>
  status?: 'draft' | 'published'
}

export type EnquiryInput = {
  name: string
  email: string
  phone?: string
  country?: string
  interest: string
  subject?: string
  message: string
  consent: boolean
}

export type Enquiry = EnquiryInput & {
  id: string
  createdAt: string
  status?: 'new' | 'read' | 'replied'
}

function token() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export function getAdminToken() {
  return token()
}

export function setAdminToken(value: string) {
  try {
    sessionStorage.setItem(TOKEN_KEY, value)
  } catch {
    // storage unavailable in private mode
  }
}

export function clearAdminToken() {
  try {
    sessionStorage.removeItem(TOKEN_KEY)
  } catch {
    // ignore
  }
}

function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const value = token()
  return value ? { Authorization: `Bearer ${value}`, ...extra } : extra
}

async function fetchJson<T>(path: string, init?: RequestInit, timeout = 3500): Promise<T> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeout)
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        ...(init?.body && !(init.body instanceof File) ? { 'Content-Type': 'application/json' } : {}),
        ...authHeaders(init?.headers as Record<string, string>),
      },
    })
    const text = await res.text()
    const data = text ? JSON.parse(text) : null
    if (!res.ok) throw new Error(data?.error || data?.message || `Request failed (${res.status})`)
    return data as T
  } finally {
    window.clearTimeout(timer)
  }
}

function normalisePost(raw: Partial<Post> & { bodyMarkdown?: string; coverImageUrl?: string; publishedAt?: string | { seconds?: number } }): Post {
  const dateValue =
    typeof raw.publishedAt === 'object' && raw.publishedAt
      ? (raw.publishedAt.seconds ?? 0) * 1000
      : raw.publishedAt || raw.date
  const body = raw.body ?? raw.bodyMarkdown ?? ''
  const slug = raw.slug || slugify(raw.title || 'post')
  const topic = raw.topic || (slug.includes('introducing') ? 'News' : slug.includes('buying') ? 'Buying' : 'Journal')
  return {
    slug,
    title: raw.title || 'Untitled',
    excerpt: raw.excerpt || '',
    topic,
    date: raw.date || formatDate(dateValue) || 'Recent',
    readingTime: raw.readingTime || readTime(body),
    cover: raw.cover || raw.coverImageUrl || '/img/article-foreign-640.webp',
    imageAlt: raw.imageAlt || raw.title || '',
    author: raw.author || 'Legal Boutique Advisers',
    body,
  }
}

function normaliseResidence(raw: any): Residence {
  const images: Array<{ src: string; alt: string }> = Array.isArray(raw.images)
    ? raw.images.map((image: any) =>
        typeof image === 'string' ? { src: image, alt: raw.title || '' } : { src: image.src || image.url || '', alt: image.alt || raw.title || '' }
      )
    : []
  return {
    slug: raw.slug || slugify(raw.title || 'residence'),
    refCode: raw.refCode || 'LBA',
    status: raw.status || 'published',
    availability: raw.availability || 'available',
    operation: raw.operation || 'sale',
    type: raw.type || 'villa',
    title: raw.title || 'Residence',
    excerpt: raw.excerpt || '',
    description: raw.description || raw.descriptionMarkdown || '',
    area: raw.area || 'Marbella',
    district: raw.district,
    price: raw.price ?? null,
    priceLabel: raw.priceLabel,
    beds: raw.beds,
    baths: raw.baths,
    buildArea: raw.buildArea,
    terraceArea: raw.terraceArea,
    plotArea: raw.plotArea,
    yearBuilt: raw.yearBuilt,
    energyRating: raw.energyRating,
    features: Array.isArray(raw.features) ? raw.features : [],
    images: images.length ? images : seedResidences[0].images,
    featured: Boolean(raw.featured),
    featuredRank: raw.featuredRank ?? 100,
    publishedAt: raw.publishedAt,
  }
}

export async function getPublishedPosts(): Promise<Post[]> {
  try {
    const data = await fetchJson<{ posts?: unknown[] } | unknown[]>('/posts')
    const list = Array.isArray(data) ? data : data.posts || []
    if (Array.isArray(list) && list.length > 0) return list.map((item) => normalisePost(item as any))
  } catch {
    // The static build can run without the API; use the bundled journal copy.
  }
  return seedPosts
}

export async function getPublishedPost(slug: string): Promise<Post | null> {
  try {
    const data = await fetchJson<{ post?: unknown } | unknown>(`/posts/${encodeURIComponent(slug)}`)
    const raw = (data as any)?.post ?? data
    if (raw && (raw as any).slug) return normalisePost(raw as any)
  } catch {
    // fall through to local seed
  }
  return seedPosts.find((post) => post.slug === slug) ?? null
}

export async function getPublishedResidences(): Promise<Residence[]> {
  try {
    const data = await fetchJson<{ residences?: unknown[] } | unknown[]>('/residences')
    const list = Array.isArray(data) ? data : data.residences || []
    if (Array.isArray(list) && list.length > 0) {
      return list.map((item) => normaliseResidence(item)).filter((r) => r.status === 'published')
    }
  } catch {
    // static preview fallback
  }
  return seedResidences.filter((residence) => residence.status === 'published')
}

export async function getPublishedResidence(slug: string): Promise<Residence | null> {
  try {
    const data = await fetchJson<{ residence?: unknown } | unknown>(`/residences/${encodeURIComponent(slug)}`)
    const raw = (data as any)?.residence ?? data
    if (raw && (raw as any).slug) return normaliseResidence(raw)
  } catch {
    // fall through to local seed
  }
  return seedResidences.find((residence) => residence.slug === slug) ?? null
}

export async function submitEnquiry(input: EnquiryInput): Promise<{ id: string; local?: boolean }> {
  const interestMap: Record<string, string> = {
    Residences: 'residence',
    'Real Estate': 'property',
    'Legal & Tax': 'legal',
    'Private Client Services': 'private-client',
    'General enquiry': 'general',
  }
  const payload = {
    fullName: input.name,
    email: input.email,
    phone: input.phone || null,
    country: input.country || null,
    interest: interestMap[input.interest] || input.interest,
    subject: input.subject || null,
    message: input.message,
    consent: input.consent,
  }
  try {
    const data = await fetchJson<{ id?: string; enquiry?: { id?: string } }>(
      '/contact/enquiries',
      { method: 'POST', body: JSON.stringify(payload) },
      2800
    )
    return { id: data.id || data.enquiry?.id || `ENQ-${Date.now()}` }
  } catch {
    // Keep a local record when the API is offline so the visitor still sees confirmation.
    const enquiry: Enquiry = {
      ...input,
      id: `LOCAL-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    }
    try {
      const key = 'lba-local-enquiries'
      const existing = JSON.parse(localStorage.getItem(key) || '[]') as Enquiry[]
      existing.unshift(enquiry)
      localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)))
    } catch {
      // ignore storage errors
    }
    return { id: enquiry.id, local: true }
  }
}

export async function adminLogin(email: string, password: string) {
  const data = await fetchJson<{ token: string; email?: string }>('/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  if (data.token) setAdminToken(data.token)
  return data
}

export async function adminMe() {
  return fetchJson<{ email?: string; ok?: boolean }>('/admin/me')
}

export async function adminCreatePost(input: PostInput) {
  const payload = {
    title: input.title,
    slug: input.slug || slugify(input.title),
    excerpt: input.excerpt,
    bodyMarkdown: input.body,
    coverImageUrl: input.cover || input.coverImageUrl || null,
    status: input.status || 'draft',
  }
  return fetchJson<{ post: Post }>('/admin/posts', { method: 'POST', body: JSON.stringify(payload) })
}

export async function adminUpdatePost(slug: string, input: Partial<PostInput>) {
  const payload: Record<string, unknown> = {}
  if (input.title !== undefined) payload.title = input.title
  if (input.slug !== undefined) payload.slug = input.slug || slugify(input.title || '')
  if (input.excerpt !== undefined) payload.excerpt = input.excerpt
  if (input.body !== undefined) payload.bodyMarkdown = input.body
  if (input.cover !== undefined || input.coverImageUrl !== undefined) payload.coverImageUrl = input.cover || input.coverImageUrl || null
  if (input.status !== undefined) payload.status = input.status
  return fetchJson<{ post: Post }>(`/admin/posts/${encodeURIComponent(slug)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function adminDeletePost(slug: string) {
  return fetchJson<{ ok: boolean }>(`/admin/posts/${encodeURIComponent(slug)}`, { method: 'DELETE' })
}

function residencePayload(input: ResidenceInput) {
  const images = (input.images || []).map((image, index) =>
    typeof image === 'string'
      ? { url: image, alt: input.title || `Image ${index + 1}` }
      : { url: image.src || (image as unknown as { url?: string }).url || '', alt: image.alt || input.title || '' }
  )
  const payload: Record<string, unknown> = {
    ...input,
    descriptionMarkdown: input.description ?? input.descriptionMarkdown ?? '',
    images,
  }
  delete payload.description
  return payload
}

export async function adminCreateResidence(input: ResidenceInput) {
  return fetchJson<{ residence: Residence }>('/admin/residences', {
    method: 'POST',
    body: JSON.stringify(residencePayload(input)),
  })
}

export async function adminUpdateResidence(slug: string, input: Partial<ResidenceInput>) {
  return fetchJson<{ residence: Residence }>(`/admin/residences/${encodeURIComponent(slug)}`, {
    method: 'PUT',
    body: JSON.stringify(residencePayload(input as ResidenceInput)),
  })
}

export async function adminDeleteResidence(slug: string) {
  return fetchJson<{ ok: boolean }>(`/admin/residences/${encodeURIComponent(slug)}`, { method: 'DELETE' })
}

export async function adminUploadImage(file: File): Promise<{ url: string; filename?: string }> {
  const res = await fetch(`${API_BASE}/admin/uploads`, {
    method: 'POST',
    headers: {
      ...authHeaders({ 'Content-Type': file.type || 'application/octet-stream' }),
      'X-Filename': file.name,
    },
    body: file,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Upload failed (${res.status})`)
  return data
}

export async function adminListEnquiries(): Promise<Enquiry[]> {
  const data = await fetchJson<{ enquiries?: Array<Record<string, unknown>> } | Array<Record<string, unknown>>>('/admin/enquiries')
  const list = Array.isArray(data) ? data : data.enquiries || []
  return list.map((raw) => ({
    id: String(raw.id || ''),
    name: String(raw.fullName ?? raw.name ?? ''),
    fullName: raw.fullName,
    email: String(raw.email || ''),
    phone: raw.phone ? String(raw.phone) : undefined,
    country: raw.country ? String(raw.country) : undefined,
    interest: String(raw.interest || 'general'),
    subject: raw.subject ? String(raw.subject) : undefined,
    message: String(raw.message || ''),
    consent: true,
    createdAt: String(raw.createdAt || new Date().toISOString()),
    status: raw.status as Enquiry['status'],
  }))
}

export async function adminDeleteEnquiry(id: string) {
  return fetchJson<{ ok: boolean }>(`/admin/enquiries/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

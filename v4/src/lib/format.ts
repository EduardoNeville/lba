export function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'untitled'
  )
}

export function formatPrice(value: number | null | undefined, label?: string) {
  if (value === null || value === undefined) return 'Price on application'
  const formatted = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value)
  if (label === 'from') return `From ${formatted}`
  if (label === 'reduced') return `${formatted} · reduced`
  return formatted
}

export function formatDate(value: string | number | Date | undefined) {
  if (!value) return ''
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return typeof value === 'string' ? value : ''
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function readTime(text: string) {
  const words = text.trim().split(/\s+/).length
  return `${Math.max(1, Math.round(words / 220))} minute read`
}

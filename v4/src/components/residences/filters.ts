import type { Residence } from '../../data/residences'

export type ResidenceFilters = {
  query: string
  area: string
  type: string
  operation: string
  availability: string
  sort: 'featured' | 'price-asc' | 'price-desc' | 'recent'
}

export const DEFAULT_FILTERS: ResidenceFilters = {
  query: '',
  area: 'All areas',
  type: 'All types',
  operation: 'All operations',
  availability: 'All availability',
  sort: 'featured',
}

export function filterResidences(
  list: Residence[],
  filters: ResidenceFilters,
  onlyPublished = true
): Residence[] {
  const query = filters.query.trim().toLowerCase()
  const filtered = list.filter((residence) => {
    if (onlyPublished && residence.status !== 'published') return false
    if (filters.area !== 'All areas' && residence.area !== filters.area) return false
    if (filters.type !== 'All types' && residence.type !== filters.type) return false
    if (filters.operation !== 'All operations' && residence.operation !== filters.operation) return false
    if (filters.availability !== 'All availability' && residence.availability !== filters.availability)
      return false
    if (!query) return true
    const haystack = [
      residence.title,
      residence.excerpt,
      residence.area,
      residence.district,
      residence.refCode,
      residence.type,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return haystack.includes(query)
  })

  const sorted = [...filtered]
  switch (filters.sort) {
    case 'price-asc':
      sorted.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER))
      break
    case 'price-desc':
      sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1))
      break
    case 'recent':
      sorted.sort((a, b) => String(b.publishedAt ?? '').localeCompare(String(a.publishedAt ?? '')))
      break
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.featuredRank - b.featuredRank)
  }
  return sorted
}

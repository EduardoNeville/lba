import type { Residence } from '../../data/residences'

export const PROPERTY_TYPES = ['villa', 'apartment', 'penthouse', 'townhouse', 'plot', 'finca', 'commercial'] as const
export const PROPERTY_AREAS = [
  'Marbella',
  'Golden Mile',
  'Nueva Andalucía',
  'Puerto Banús',
  'San Pedro de Alcántara',
  'Benahavís',
  'Estepona',
  'Sotogrande',
  'Málaga',
  'Other',
] as const

export const PROPERTY_FEATURES = [
  'Sea view',
  'Golf view',
  'Mountain view',
  'Private pool',
  'Communal pool',
  'Garden',
  'Terrace',
  'Lift',
  'Garage',
  'Gated community',
  'New build',
  'Renovated',
  'Walk to beach',
  'Furnished',
  'Guest apartment',
  'Gym',
  'Spa',
] as const

export const TYPE_LABELS: Record<Residence['type'], string> = {
  villa: 'Villa',
  apartment: 'Apartment',
  penthouse: 'Penthouse',
  townhouse: 'Townhouse',
  plot: 'Plot',
  finca: 'Finca',
  commercial: 'Commercial',
}

export const AVAILABILITY_LABELS: Record<Residence['availability'], string> = {
  available: 'Available',
  reserved: 'Reserved',
  sold: 'Sold',
}

export const OPERATION_LABELS: Record<Residence['operation'], string> = {
  sale: 'For sale',
  rent: 'For rent',
}

export function typeLabel(type: Residence['type']) {
  return TYPE_LABELS[type] ?? type
}

export function availabilityLabel(value: Residence['availability']) {
  return AVAILABILITY_LABELS[value] ?? value
}

export function areaLabel(residence: Residence) {
  return residence.district ? `${residence.area} · ${residence.district}` : residence.area
}

export type PanelPerson = { name: string; role: string; image: string }

export type PanelData = {
  id: string
  eyebrow: string
  title: string
  subtitle?: string
  image: string
  imageAlt: string
  paragraphs: string[]
  itemsTitle?: string
  items?: string[]
  groups?: { title: string; items: string[] }[]
  who?: PanelPerson
  ctaLabel: string
  subject?: string
}

const marisela = {
  name: 'Marisela Castro Abad',
  role: 'Founder and managing lawyer',
  image: '/img/portrait-1-320.webp',
}
const esther = {
  name: 'Esther Neville',
  role: 'Property and private client adviser',
  image: '/img/portrait-2-320.webp',
}

export const panels: Record<string, PanelData> = {
  'area-law': {
    id: 'area-law',
    eyebrow: 'Service',
    title: 'Real Estate Law',
    image: '/img/area-law-960.webp',
    imageAlt: 'Office desk with a brass lamp, books and warm light',
    paragraphs: [
      'Legal work for buying, owning and selling property in Spain. Our lawyers check the property and the contract before you make an offer, and stay with the purchase until completion.',
    ],
    itemsTitle: 'What we handle',
    items: [
      'Purchase and sale',
      'Due diligence on the property',
      'Contracts and negotiation',
      'Co-ownership and development',
      'Leases and tenancy',
    ],
    who: marisela,
    ctaLabel: 'Ask about this service',
    subject: 'Real Estate Law',
  },
  'area-tax': {
    id: 'area-tax',
    eyebrow: 'Service',
    title: 'Tax & Inheritance',
    image: '/img/area-tax-960.webp',
    imageAlt: 'Warm interior detail with stone and wood finishes',
    paragraphs: [
      'Tax advice and structuring for individuals, families and their assets in Spain, including inheritance and donations.',
    ],
    itemsTitle: 'What we handle',
    items: [
      'Tax planning',
      'Wealth structuring',
      'Inheritance and succession',
      'Tax compliance',
      'International mobility',
    ],
    who: marisela,
    ctaLabel: 'Ask about this service',
    subject: 'Tax & Inheritance',
  },
  'area-corporate': {
    id: 'area-corporate',
    eyebrow: 'Service',
    title: 'Corporate & Investment',
    image: '/img/area-corporate-960.webp',
    imageAlt: 'Meeting table in a bright office',
    paragraphs: [
      'Legal advice for companies, investors and entrepreneurs who operate in Spain or invest here.',
    ],
    itemsTitle: 'What we handle',
    items: [
      'Company formation',
      'Commercial contracts',
      'Mergers, acquisitions and transactions',
      'Shareholder agreements',
      'Regulatory matters',
    ],
    who: marisela,
    ctaLabel: 'Ask about this service',
    subject: 'Corporate & Investment',
  },
  'area-buying': {
    id: 'area-buying',
    eyebrow: 'Service',
    title: 'Buying & Selling',
    image: '/img/area-buying-960.webp',
    imageAlt: 'Villa terrace with a pool and views',
    paragraphs: [
      'Buying, selling and investing in property in Spain, with a focus on Marbella and the Costa del Sol. Some homes are never publicly marketed, so we also search through our own network.',
    ],
    itemsTitle: 'What we handle',
    items: [
      'Property search, including off-market homes',
      'Buying, from the first visit to the keys',
      'Selling: pricing, presentation and qualified buyers',
      'Investment advice across Spain’s main markets',
    ],
    who: esther,
    ctaLabel: 'Ask about this service',
    subject: 'Buying & Selling',
  },
  'area-relocation': {
    id: 'area-relocation',
    eyebrow: 'Service',
    title: 'Relocation to Spain',
    image: '/img/area-relocation-960.webp',
    imageAlt: 'Mediterranean garden terrace',
    paragraphs: [
      'Help for you and your family with the move to Spain, from visa and residency to settling in.',
    ],
    itemsTitle: 'What we handle',
    items: [
      'Visa and residency',
      'Settling in and local life',
      'Architecture and renovation, with our collaborating architect',
      'Concierge help with everyday requests',
    ],
    who: esther,
    ctaLabel: 'Ask about this service',
    subject: 'Relocation to Spain',
  },
  'area-home': {
    id: 'area-home',
    eyebrow: 'Service',
    title: 'Home Management',
    image: '/img/area-home-960.webp',
    imageAlt: 'Calm living room looking out to the garden',
    paragraphs: [
      'We look after your home in Spain while you are away. The Private Home Membership covers the visits, the upkeep and the people who work on the house.',
    ],
    itemsTitle: 'What we handle',
    items: [
      'Regular property inspections',
      'Maintenance and repairs',
      'Housekeeping and services',
      'Key holding and security',
      'Arrival preparation',
      'Vendor coordination',
      'Monthly reporting',
      'Priority support',
    ],
    who: esther,
    ctaLabel: 'Ask about this service',
    subject: 'Home Management',
  },
  'service-legal': {
    id: 'service-legal',
    eyebrow: 'Service',
    title: 'Legal & Tax',
    subtitle: 'Real estate law · Tax & structuring · Corporate',
    image: '/img/office-despacho.jpg',
    imageAlt: 'Walnut desk with a brass lamp and law books in an arched niche',
    paragraphs: [
      'Legal, tax and corporate advice for international clients in Spain, from the first review to completion and beyond.',
      'Our lawyers work alongside the property and private client teams, so legal and tax questions are considered from day one.',
    ],
    groups: [
      {
        title: 'Real Estate Law',
        items: ['Purchase and sale', 'Due diligence on the property', 'Contracts and negotiation', 'Co-ownership and development', 'Leases and tenancy'],
      },
      {
        title: 'Tax & Inheritance',
        items: ['Tax planning', 'Wealth structuring', 'Inheritance and succession', 'Tax compliance', 'International mobility'],
      },
      {
        title: 'Corporate & Investment',
        items: ['Company formation', 'Commercial contracts', 'Mergers, acquisitions and transactions', 'Shareholder agreements', 'Regulatory matters'],
      },
    ],
    who: marisela,
    ctaLabel: 'Ask about this service',
    subject: 'Legal & Tax',
  },
  'service-property': {
    id: 'service-property',
    eyebrow: 'Service',
    title: 'Real Estate',
    subtitle: 'Buying · Selling · Investment advisory',
    image: '/img/hero-1672.webp',
    imageAlt: 'Villa terrace with an infinity pool and the sea',
    paragraphs: [
      'A property search and sales service for homes in Marbella and across the Costa del Sol, with the legal review built in.',
    ],
    itemsTitle: 'What we handle',
    items: [
      'Property search, including off-market homes',
      'Buying, from the first visit to the keys',
      'Selling: pricing, presentation and qualified buyers',
      'Investment advice across Spain’s main markets',
    ],
    who: esther,
    ctaLabel: 'Ask about this service',
    subject: 'Real Estate',
  },
  'service-private-client': {
    id: 'service-private-client',
    eyebrow: 'Service',
    title: 'Private Client Services',
    subtitle: 'Home management · Relocation · Concierge',
    image: '/img/pc-hero-salon.jpg',
    imageAlt: 'Private lounge with garden views and warm light',
    paragraphs: [
      'Relocation, home management and everyday support for international families living in Spain.',
    ],
    itemsTitle: 'What we handle',
    items: [
      'Private Home Membership',
      'Visa, residency and settling in',
      'Architecture and renovation coordination',
      'Concierge and everyday requests',
    ],
    who: esther,
    ctaLabel: 'Ask about this service',
    subject: 'Private Client Services',
  },
  'property-1': {
    id: 'property-1',
    eyebrow: 'Residence',
    title: 'Villa above the Golden Mile',
    subtitle: 'Marbella · Costa del Sol',
    image: '/img/residence-modern.jpg',
    imageAlt: 'Contemporary villa with a pool and sea views',
    paragraphs: [
      'A contemporary five-bedroom villa on the hillside above the Golden Mile, with an infinity pool, sea views from every principal room and a private lift to all levels.',
    ],
    itemsTitle: 'Highlights',
    items: ['Five bedrooms', 'Infinity pool', 'Sea views', 'Private lift'],
    who: esther,
    ctaLabel: 'Enquire about this residence',
    subject: 'Villa above the Golden Mile',
  },
  'property-2': {
    id: 'property-2',
    eyebrow: 'Residence',
    title: 'Cortijo with olive grove',
    subtitle: 'Benahavís · Andalusia',
    image: '/img/residence-finca.jpg',
    imageAlt: 'Whitewashed courtyard with arches and an olive tree',
    paragraphs: [
      'A restored Andalusian cortijo on 1.2 hectares, twenty minutes from Puerto Banús, with six bedrooms, a pool and its own olive production.',
    ],
    itemsTitle: 'Highlights',
    items: ['Six bedrooms', 'Guest apartment', 'Olive grove', 'Private pool'],
    who: esther,
    ctaLabel: 'Enquire about this residence',
    subject: 'Cortijo with olive grove',
  },
  'team-marisela': {
    id: 'team-marisela',
    eyebrow: 'Team',
    title: 'Marisela Castro Abad',
    subtitle: 'Founder & Managing Lawyer',
    image: '/img/team-marisela.jpg',
    imageAlt: 'Portrait of Marisela Castro Abad',
    paragraphs: [
      'Marisela founded the firm and leads the legal work. She has advised private and international clients in Spain for more than 25 years, mainly on real estate, investment and tax.',
    ],
    ctaLabel: 'Talk to Marisela',
    subject: 'Marisela Castro Abad',
  },
  'team-esther': {
    id: 'team-esther',
    eyebrow: 'Team',
    title: 'Esther Neville',
    subtitle: 'Property & Private Client Adviser',
    image: '/img/team-esther.jpeg',
    imageAlt: 'Portrait of Esther Neville',
    paragraphs: [
      'Esther leads property and private client advice. She helps clients buy, sell and settle into life in Spain, with a focus on investments and family moves.',
    ],
    ctaLabel: 'Talk to Esther',
    subject: 'Esther Neville',
  },
  'team-bettina': {
    id: 'team-bettina',
    eyebrow: 'Team',
    title: 'Bettina R. Lindstrøm',
    subtitle: 'Collaborating Architect',
    image: '/img/team-bettina.jpeg',
    imageAlt: 'Portrait of Bettina R. Lindstrøm',
    paragraphs: [
      'Bettina works with clients on renovations and new builds, coordinating design and planning with our legal and property teams.',
    ],
    ctaLabel: 'Ask about a renovation',
    subject: 'Bettina R. Lindstrøm',
  },
  'team-joseluis': {
    id: 'team-joseluis',
    eyebrow: 'Team',
    title: 'José Luis Díaz Vázquez',
    subtitle: 'Legal Counsel',
    image: '/img/team-joseluis.jpg',
    imageAlt: 'Portrait of José Luis Díaz Vázquez',
    paragraphs: [
      'José Luis advises on employment law and commercial matters for clients and businesses in Spain.',
    ],
    ctaLabel: 'Ask about legal counsel',
    subject: 'José Luis Díaz Vázquez',
  },
  'team-galina': {
    id: 'team-galina',
    eyebrow: 'Team',
    title: 'Galina Dimitrova Nencheva',
    subtitle: 'Client Services Manager',
    image: '/img/team-galina.jpg',
    imageAlt: 'Portrait of Galina Dimitrova Nencheva',
    paragraphs: [
      'Galina runs client services, coordinating day-to-day support across the legal, property and private client teams.',
    ],
    ctaLabel: 'Speak with client services',
    subject: 'Galina Dimitrova Nencheva',
  },
}

export const PANEL_INTERESTS: Record<string, string> = {
  'service-legal': 'legal',
  'area-law': 'legal',
  'area-tax': 'legal',
  'area-corporate': 'legal',
  'service-property': 'property',
  'area-buying': 'property',
  'area-home': 'property',
  'service-private-client': 'private-client',
  'area-relocation': 'private-client',
}

export function getPanel(id: string) {
  return panels[id]
}

export function interestForPanel(id: string) {
  if (id.startsWith('property-') || id.startsWith('team-')) return 'general'
  return PANEL_INTERESTS[id] ?? 'general'
}

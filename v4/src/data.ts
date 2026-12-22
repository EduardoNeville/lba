export type NavItem = { label: string; href: string }
export type HeroSlide = { title: string; blurb: string; partner: 'marisela' | 'esther' }
export type ServiceCard = {
  id: string
  panel: string
  title: string
  titleLines: [string, string]
  text: string
  meta: string
  image: string
  alt: string
  icon: string
  anchor?: string
}

export const contact = {
  email: 'info@legalboutiqueadvisers.com',
  phone: '+34 952 777 991',
  phoneHref: 'tel:+34952777991',
  phone2: '+34 663 109 014',
  phone2Href: 'tel:+34663109014',
  whatsapp:
    'https://wa.me/34663109014?text=' +
    encodeURIComponent('Hello, I would like to make an enquiry about your services in Spain.'),
  whatsappService:
    'https://wa.me/34663109014?text=' +
    encodeURIComponent(
      'Hello, I would like to know which of your services fits my situation.'
    ),
  address: ['Calle Nuestra Señora de Gracia, 26, Bajo', 'Marbella, Málaga', 'Spain'],
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Calle%20Nuestra%20Se%C3%B1ora%20de%20Gracia%2026%2C%20Marbella',
  hours: 'Monday to Friday, 9:00 to 18:00 CET',
}

export const navigation: NavItem[] = [
  { label: 'Law', href: '/#law' },
  { label: 'Real Estate', href: '/#property' },
  { label: 'Residences', href: '/residences' },
  { label: 'Journal', href: '/blog' },
  { label: 'About', href: '/#about' },
]

export const mobileNavigation: NavItem[] = [
  ...navigation,
  { label: 'Private Client', href: '/#private-client' },
  { label: 'Contact', href: '/contact' },
]

export const statement = {
  text: 'A law firm, real estate agency and property management company working as one team, for international clients in Spain.',
  meta: ['Marbella · Costa del Sol', 'Law · Real Estate · Private Client'],
  ctaLabel: 'Discuss a project',
}

export const heroSlides: HeroSlide[] = [
  {
    title: 'Real Estate Law',
    blurb:
      'Due diligence, contracts and completion when you buy, own or sell property in Spain.',
    partner: 'marisela',
  },
  {
    title: 'Tax & Inheritance',
    blurb:
      'Tax planning and structuring for individuals and families, including inheritance and donations.',
    partner: 'marisela',
  },
  {
    title: 'Corporate & Investment',
    blurb:
      'Company formation, commercial contracts and shareholder agreements for investors in Spain.',
    partner: 'marisela',
  },
  {
    title: 'Buying & Selling',
    blurb:
      'Property search, including homes that are not publicly marketed, and help with each step of a purchase or sale.',
    partner: 'esther',
  },
  {
    title: 'Relocation',
    blurb:
      'Visa, residency and the practical side of moving your family to Spain.',
    partner: 'esther',
  },
  {
    title: 'Home Management',
    blurb:
      'Inspections, maintenance, key holding and a monthly report on your home while you are away.',
    partner: 'esther',
  },
]

export const partners = {
  marisela: {
    name: 'Marisela Castro Abad',
    role: 'Founder & managing lawyer',
    note: '25+ years of experience',
    image: '/img/portrait-1-320.webp',
    alt: 'Portrait of Marisela Castro Abad',
  },
  esther: {
    name: 'Esther Neville',
    role: 'Property & private client adviser',
    note: 'Master’s in Law and Economics',
    image: '/img/portrait-2-320.webp',
    alt: 'Portrait of Esther Neville',
  },
} as const

export const services: ServiceCard[] = [
  {
    id: 'law',
    anchor: 'law',
    panel: 'area-law',
    title: 'Real Estate Law',
    titleLines: ['Real Estate', 'Law'],
    text: 'Purchase and sale, due diligence, contracts, co-ownership and leases.',
    meta: 'Real estate law · Due diligence · Contracts',
    image: '/img/area-law-960.webp',
    alt: 'Office desk with a brass lamp, books and warm light',
    icon: 'i-contract',
  },
  {
    id: 'tax',
    panel: 'area-tax',
    title: 'Tax & Inheritance',
    titleLines: ['Tax &', 'Inheritance'],
    text: 'Tax planning, wealth structuring, inheritance and donations.',
    meta: 'Tax planning · Wealth structuring · Succession',
    image: '/img/area-tax-960.webp',
    alt: 'Warm interior detail with stone and wood finishes',
    icon: 'i-tax',
  },
  {
    id: 'corporate',
    panel: 'area-corporate',
    title: 'Corporate & Investment',
    titleLines: ['Corporate &', 'Investment'],
    text: 'Company formation, commercial contracts and shareholder agreements.',
    meta: 'Company formation · Contracts · Shareholders',
    image: '/img/area-corporate-960.webp',
    alt: 'Meeting table in a bright office',
    icon: 'i-chart',
  },
  {
    id: 'buying',
    anchor: 'property',
    panel: 'area-buying',
    title: 'Buying & Selling',
    titleLines: ['Buying &', 'Selling'],
    text: 'Property search, purchases, sales and investment advice.',
    meta: 'Search · Purchases · Sales · Investment',
    image: '/img/area-buying-960.webp',
    alt: 'Villa terrace with a pool and views',
    icon: 'i-home',
  },
  {
    id: 'relocation',
    panel: 'area-relocation',
    title: 'Relocation to Spain',
    titleLines: ['Relocation', 'to Spain'],
    text: 'Visa, residency and settling in with your family.',
    meta: 'Visa · Residency · Settling in',
    image: '/img/area-relocation-960.webp',
    alt: 'Mediterranean garden terrace',
    icon: 'i-case',
  },
  {
    id: 'home',
    anchor: 'private-client',
    panel: 'area-home',
    title: 'Home Management',
    titleLines: ['Home', 'Management'],
    text: 'Inspections, repairs, key holding and monthly reports.',
    meta: 'Inspections · Maintenance · Key holding',
    image: '/img/area-home-960.webp',
    alt: 'Calm living room looking out to the garden',
    icon: 'i-key',
  },
]

// Core service pillars used across the site and by the reading panel.
export const servicePillars = [
  {
    id: 'law',
    panel: 'service-legal',
    title: 'Legal & Tax',
    meta: 'Real estate law · Tax & structuring · Corporate',
    text: 'Legal, tax and corporate advice for international clients in Spain, from the first review to completion and beyond.',
    image: '/img/office-despacho.jpg',
    alt: 'Walnut desk with a brass lamp and law books in an arched niche',
  },
  {
    id: 'property',
    panel: 'service-property',
    title: 'Real Estate',
    meta: 'Buying · Selling · Investment advisory',
    text: 'A property search and sales service for homes in Marbella and across the Costa del Sol, with the legal review built in.',
    image: '/img/hero-1672.webp',
    alt: 'Villa terrace with an infinity pool and the sea',
  },
  {
    id: 'private-client',
    panel: 'service-private-client',
    title: 'Private Client Services',
    meta: 'Home management · Relocation · Concierge',
    text: 'Relocation, home management and everyday support for international families living in Spain.',
    image: '/img/pc-hero-salon.jpg',
    alt: 'Private lounge with garden views and warm afternoon light',
  },
]

export const firmPoints = [
  { title: 'One person to call.', body: 'You always know who to ask.' },
  {
    title: 'Legal and tax advice from day one.',
    body: 'Our lawyers are involved before you make an offer, not after.',
  },
  {
    title: 'We don’t disappear after completion.',
    body: 'When you get the keys, we’re still here.',
  },
]

export const properties = [
  {
    id: 'golden-mile',
    panel: 'property-1',
    title: 'Villa above the Golden Mile',
    meta: 'Marbella · Costa del Sol',
    price: '€6,450,000',
    slug: 'villa-infinity-pool-golden-mile',
    image: '/img/residence-modern.jpg',
    alt: 'Contemporary villa with a pool and sea views',
  },
  {
    id: 'finca',
    panel: 'property-2',
    title: 'Contemporary finca in the hills',
    meta: 'Benahavís · Andalusia',
    price: '€2,380,000',
    slug: 'cortijo-olive-grove-benahavis',
    image: '/img/residence-finca.jpg',
    alt: 'Whitewashed courtyard with arches and an olive tree',
  },
]

export const teamMembers = [
  {
    id: 'marisela',
    panel: 'team-marisela',
    name: 'Marisela Castro Abad',
    role: 'Founder & Managing Lawyer',
    image: '/img/team-marisela.jpg',
    alt: 'Portrait of Marisela Castro Abad',
  },
  {
    id: 'esther',
    panel: 'team-esther',
    name: 'Esther Neville',
    role: 'Property & Private Client Adviser',
    image: '/img/team-esther.jpeg',
    alt: 'Portrait of Esther Neville',
  },
  {
    id: 'bettina',
    panel: 'team-bettina',
    name: 'Bettina R. Lindstrøm',
    role: 'Collaborating Architect',
    image: '/img/team-bettina.jpeg',
    alt: 'Portrait of Bettina R. Lindstrøm',
  },
  {
    id: 'joseluis',
    panel: 'team-joseluis',
    name: 'José Luis Díaz Vázquez',
    role: 'Legal Counsel',
    image: '/img/team-joseluis.jpg',
    alt: 'Portrait of José Luis Díaz Vázquez',
  },
  {
    id: 'galina',
    panel: 'team-galina',
    name: 'Galina Dimitrova Nencheva',
    role: 'Client Services Manager',
    image: '/img/team-galina.jpg',
    alt: 'Portrait of Galina Dimitrova Nencheva',
  },
]

export const teamPartners = [
  {
    panel: 'team-marisela',
    name: 'Marisela Castro Abad',
    text: 'Founder and managing lawyer. Real estate, tax and international private clients.',
  },
  {
    panel: 'team-esther',
    name: 'Esther Neville',
    text: 'Property and private client adviser. Investments and life in Spain.',
  },
]

export const work = [
  {
    panel: 'property-1',
    image: '/img/office-despacho.jpg',
    alt: 'Walnut desk with a brass lamp in the Marbella office',
  },
  {
    panel: 'property-2',
    image: '/img/home-hero.jpg',
    alt: 'Villa terrace overlooking the Mediterranean',
  },
  {
    panel: 'area-home',
    image: '/img/pc-keys.jpg',
    alt: 'Keys to a new home on a wooden table',
  },
  {
    panel: 'area-buying',
    image: '/img/lifestyle-golf.jpg',
    alt: 'Golf lake at Villa Padierna, Marbella',
  },
]

export const membership = {
  label: 'Home management',
  titleLines: ['Private home', 'membership.'],
  text: 'We look after your property in Spain while you are away. The membership covers regular visits, maintenance, the staff and services the house needs and a report every month. Terms are set for each home.',
  image: '/img/membership-1499.webp',
  imageAlt: 'Sunlit living room opening onto a private garden',
  points: [
    {
      icon: 'i-key',
      title: 'Key holding and security',
      text: 'We keep a set of keys and look after the security of the house.',
    },
    {
      icon: 'i-home',
      title: 'Maintenance and repairs',
      text: 'We arrange the repairs and check the work with the trades.',
    },
    {
      icon: 'i-people',
      title: 'Housekeeping and staff',
      text: 'Cleaning, gardens and other services, coordinated for you.',
    },
    {
      icon: 'i-case',
      title: 'Arrival preparation',
      text: 'The house is ready before you or your guests arrive.',
    },
  ],
}

export const offices = [
  {
    label: 'WhatsApp',
    detail: contact.phone2,
    note: 'Write to us at any time.',
    href: contact.whatsapp,
    icon: 'i-whatsapp',
    tone: 'filled',
  },
  {
    label: 'Call the office',
    detail: contact.phone,
    note: 'Our office in Marbella.',
    href: contact.phoneHref,
    icon: 'i-phone',
    tone: 'soft',
  },
  {
    label: 'Send an email',
    detail: contact.email,
    note: 'For documents and longer questions.',
    href: `mailto:${contact.email}?subject=Private%20enquiry`,
    icon: 'i-mail',
    tone: 'soft',
  },
]

// Exactly ten situations are rendered in the home ticker.
export const situations = [
  {
    panel: 'area-buying',
    tag: 'Buying',
    title: 'Buying a villa on the Costa del Sol',
    text: 'We search, check the property and the contract, and stay with you until you have the keys.',
  },
  {
    panel: 'area-tax',
    tag: 'Inheritance',
    title: 'Inheriting a property in Spain',
    text: 'Succession, inheritance tax and putting the house in the heirs’ names.',
  },
  {
    panel: 'area-relocation',
    tag: 'Relocation',
    title: 'Moving your family to Marbella',
    text: 'Visa, residency and the practical side of settling in.',
  },
  {
    panel: 'area-law',
    tag: 'Contracts',
    title: 'Checking a contract before you sign',
    text: 'A lawyer reads the reservation and purchase contracts before you commit.',
  },
  {
    panel: 'area-corporate',
    tag: 'Company',
    title: 'Setting up a company in Spain',
    text: 'Company formation, commercial contracts and shareholder agreements.',
  },
  {
    panel: 'area-buying',
    tag: 'Selling',
    title: 'Selling a home you own from abroad',
    text: 'Pricing, presentation, qualified buyers and the sale, handled while you are away.',
  },
  {
    panel: 'area-home',
    tag: 'Second home',
    title: 'Looking after a second home',
    text: 'Inspections, repairs, key holding and a written report every month.',
  },
  {
    panel: 'area-relocation',
    tag: 'Renovation',
    title: 'Renovating before you move in',
    text: 'Our collaborating architect and trusted builders, coordinated for you.',
  },
  {
    panel: 'area-tax',
    tag: 'Investment',
    title: 'Structuring a property investment',
    text: 'Tax planning and the right structure before you buy.',
  },
  {
    panel: 'area-law',
    tag: 'Leases',
    title: 'Renting out your property',
    text: 'Lease contracts and tenancy questions for owners.',
  },
]

export const CONTACT_INTERESTS = [
  'Residences',
  'Real Estate',
  'Legal & Tax',
  'Private Client Services',
  'General enquiry',
] as const

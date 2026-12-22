// Seed content written to a fresh DATA_DIR. Images live in server/seed-images and
// are copied to DATA_DIR/uploads on startup so every seeded URL resolves locally.
export const seedPosts = [
  {
    title: 'Buying property in Spain as a foreign buyer: what to know before signing anything',
    slug: 'buying-property-in-spain-as-a-foreign-buyer-what-you-should-know-before-signing',
    excerpt:
      'From the NIE and the nota simple to the reservation contract and completion at the notary, a practical checklist for foreign buyers before they sign.',
    bodyMarkdown: `## Before you make an offer

Buying in Spain is straightforward when the documents are checked in the right order. These are the checks we review with every international buyer before any money changes hands.

## The checks that matter

- **NIE and bank account:** you need a Spanish tax number and a euro account for the purchase.
- **Nota simple:** the Land Registry extract confirms who owns the property and what is charged against it.
- **Planning and licences:** check that the house was built with permission and that any extension is legal.
- **Community debts:** ask the administrator for a certificate confirming the community fees are paid.
- **Reservation contract:** a reservation payment should be documented, with refund terms agreed in writing.

## Completion

At the notary you sign the public deed, receive the keys and pay the balance. Transfer tax or VAT is settled shortly afterwards, and the property is registered in your name.

> Our lawyers review the contract and the title before you commit, and stay with the file through completion.`,
    coverImageUrl: '/uploads/post-buying-foreign.webp',
    status: 'published',
    author: 'Legal Boutique Advisers',
    createdAt: '2026-10-28T09:00:00.000Z',
    updatedAt: '2026-11-05T09:00:00.000Z',
    publishedAt: '2026-11-05T09:00:00.000Z',
  },
  {
    title: 'Buying a home in Spain: what Belgian buyers should know',
    slug: 'buying-a-home-in-spain-what-belgian-buyers-should-know',
    excerpt:
      'Belgian buyers bring their own habits to a Spanish purchase. Here are the tax, succession and practical points to check before signing.',
    bodyMarkdown: `## Two countries, one purchase

Belgian buyers often ask how a Spanish home fits with their estate planning at home. The answer starts with how the property is held and where the relevant taxes are paid.

## Points to review before you sign

- **How you hold the property:** buying in your own name is simple, while a company or other structure only makes sense for a clear reason.
- **Inheritance and succession:** Spain applies the law of your habitual residence for succession, but a Spanish will still makes the process faster for your heirs.
- **Taxes on purchase:** transfer tax depends on the autonomous community, and new builds pay VAT plus stamp duty.
- **Owning costs:** annual property tax, community fees and wealth tax can apply, depending on the value of the home and your situation.
- **Double taxation:** check how the Spain and Belgium tax treaty treats income, gains and inheritance.

## The practical side

You will need an NIE, a Spanish bank account and a lawyer with a power of attorney if you cannot attend completion in person. Keep proof of the funds used for the purchase, as Spanish banks apply anti-money-laundering checks.

*This article is general information and not a substitute for advice on your own circumstances.*`,
    coverImageUrl: '/uploads/post-belgian-buyer.webp',
    status: 'published',
    author: 'Legal Boutique Advisers',
    createdAt: '2026-11-03T10:00:00.000Z',
    updatedAt: '2026-11-05T10:30:00.000Z',
    publishedAt: '2026-11-05T10:30:00.000Z',
  },
  {
    title: 'Introducing Legal Boutique Advisers: lawyers and property advisers in Marbella',
    slug: 'introducing-legal-boutique-advisers-lawyers-property-advisers-in-marbella',
    excerpt:
      'Legal Boutique Advisers brings legal, property and private client advice together under one roof in Marbella.',
    bodyMarkdown: `## One firm, three services

Legal Boutique Advisers was founded in Marbella by lawyers with more than 25 years of experience advising private and international clients in Spain. We bring together legal expertise, property advisory and private client services so that clients have one trusted point of contact.

## What we do

- **Legal and tax:** real estate law, tax and structuring, and corporate advice for international clients.
- **Real estate:** buying, selling and investment advisory, including off-market homes through our own network.
- **Private client services:** relocation, home management and concierge support for families who own a home in Spain.

## How we work

Our lawyers review the property and the contract before you make an offer, not after. When you get the keys, we are still here: the same team follows the file from the first conversation to completion and beyond.

If you are buying, selling or moving to Spain, we would be glad to talk about your plans.`,
    coverImageUrl: '/uploads/post-introducing-lba.webp',
    status: 'published',
    author: 'Legal Boutique Advisers',
    createdAt: '2026-08-26T08:00:00.000Z',
    updatedAt: '2026-09-03T08:00:00.000Z',
    publishedAt: '2026-09-03T08:00:00.000Z',
  },
];

export const seedResidences = [
  {
    title: 'Villa with infinity pool above the Golden Mile',
    slug: 'villa-infinity-pool-golden-mile',
    refCode: 'LBA-0421',
    status: 'published',
    availability: 'available',
    operation: 'sale',
    type: 'villa',
    area: 'Marbella',
    district: 'Golden Mile',
    price: 6450000,
    priceLabel: 'fixed',
    beds: 5,
    baths: 6,
    buildArea: 620,
    terraceArea: 180,
    plotArea: 1150,
    yearBuilt: 2021,
    energyRating: 'B',
    features: ['Sea view', 'Private pool', 'Gated community', 'New build', 'Lift', 'Garage', 'Garden', 'Walk to beach'],
    images: [
      {
        url: '/uploads/residence-infinity-pool.webp',
        alt: 'Covered terrace with sofas and an infinity pool over the sea',
      },
      {
        url: '/uploads/residence-infinity-sunset.webp',
        alt: 'Infinity pool and stone terrace at sunset above the sea',
      },
      {
        url: '/uploads/residence-garden-lounge.webp',
        alt: 'Living room open to a garden with olive and cypress trees',
      },
      {
        url: '/uploads/residence-villa-terrace.webp',
        alt: 'Villa terrace with a pool and views',
      },
    ],
    featured: true,
    featuredRank: 1,
    excerpt:
      'A contemporary five-bedroom villa on the hillside above the Golden Mile, with an infinity pool, sea views from every principal room and a private lift to all levels.',
    descriptionMarkdown: `## A modern villa on Marbella's most established address

Set on a quiet cul-de-sac a few minutes from the beach, the villa was completed in 2021 by a local architect known for restrained, light-filled houses. The principal floor opens entirely to the terrace, where the infinity pool appears to meet the sea.

## The layout

- Five bedrooms, all en suite, arranged over three levels served by a private lift
- Open living and dining room with a bespoke kitchen and a separate service kitchen
- Principal suite with dressing room, private terrace and sea views
- Spa level with indoor pool, gym and wine cellar

## Outside

The garden is planted with olive, pine and mature citrus, all on drip irrigation. A shaded pergola provides outdoor dining for ten, and the pool terrace faces south-west, so the house catches the last of the light.

> A rare opportunity to acquire a completed, immaculately presented house on a street where very little comes to market.`,
    createdAt: '2026-01-12T10:00:00.000Z',
    updatedAt: '2026-06-02T09:30:00.000Z',
    publishedAt: '2026-06-02T09:30:00.000Z',
  },
  {
    title: 'Cortijo with olive grove in the Benahavís hills',
    slug: 'cortijo-olive-grove-benahavis',
    refCode: 'LBA-0422',
    status: 'published',
    availability: 'sold',
    operation: 'sale',
    type: 'finca',
    area: 'Benahavís',
    district: 'Monte Mayor',
    price: 2380000,
    priceLabel: null,
    beds: 6,
    baths: 5,
    buildArea: 480,
    terraceArea: 140,
    plotArea: 12400,
    yearBuilt: 1978,
    energyRating: 'C',
    features: ['Mountain view', 'Private pool', 'Garden', 'Renovated', 'Guest apartment', 'Furnished'],
    images: [
      {
        url: '/uploads/residence-garden-lounge.webp',
        alt: 'Living room open to a garden with olive and cypress trees',
      },
      {
        url: '/uploads/residence-garden-terrace.webp',
        alt: 'Mediterranean garden terrace',
      },
      {
        url: '/uploads/residence-stone-interior.webp',
        alt: 'Warm interior detail with stone and wood finishes',
      },
      {
        url: '/uploads/residence-infinity-sunset.webp',
        alt: 'Pool terrace at sunset above the hills',
      },
    ],
    featured: false,
    featuredRank: 100,
    excerpt:
      'A restored Andalusian cortijo on 1.2 hectares, twenty minutes from Puerto Banús, with six bedrooms, a pool and its own olive production.',
    descriptionMarkdown: `## An Andalusian cortijo, restored with care

The original structure dates from the 1970s and was comprehensively restored in 2022: hand-made terracotta floors, lime-washed walls and reclaimed timber, with underfloor heating and full air conditioning throughout.

## Accommodation

- Six bedrooms across the main house and a separate two-bedroom guest apartment
- Shaded central courtyard, planted with jasmine and olive trees
- Country kitchen with a stone fireplace and a pantry
- Studio, laundry and machine rooms

## The land

Just over a hectare of gently sloping olive terraces, an orchard and a kitchen garden. The working olive press produces roughly 400 litres a year for the owner's own consumption.

**Availability:** this property is now sold. Similar cortijos in the area can be sourced through our private search.`,
    createdAt: '2025-11-04T08:00:00.000Z',
    updatedAt: '2026-04-18T16:20:00.000Z',
    publishedAt: '2025-11-06T09:00:00.000Z',
  },
  {
    title: 'Penthouse overlooking the Puerto Banús marina',
    slug: 'penthouse-puerto-banus-marina',
    refCode: 'LBA-0423',
    status: 'published',
    availability: 'reserved',
    operation: 'sale',
    type: 'penthouse',
    area: 'Puerto Banús',
    district: 'Marina',
    price: 1895000,
    priceLabel: 'reduced',
    beds: 3,
    baths: 3,
    buildArea: 210,
    terraceArea: 90,
    plotArea: 0,
    yearBuilt: 2008,
    energyRating: 'D',
    features: ['Sea view', 'Terrace', 'Communal pool', 'Lift', 'Garage', 'Walk to beach', 'Gym'],
    images: [
      {
        url: '/uploads/residence-villa-terrace.webp',
        alt: 'Terrace with a pool and views over the coast',
      },
      {
        url: '/uploads/residence-calm-living.webp',
        alt: 'Calm living room looking out to the garden',
      },
      {
        url: '/uploads/residence-garden-terrace.webp',
        alt: 'Terrace at dusk looking out over the coast',
      },
      {
        url: '/uploads/residence-infinity-pool.webp',
        alt: 'Covered terrace with sofas and an infinity pool over the sea',
      },
    ],
    featured: true,
    featuredRank: 3,
    excerpt:
      'A three-bedroom penthouse with a 90 m² roof terrace, direct marina views and a short walk to the beach clubs and restaurants of Puerto Banús.',
    descriptionMarkdown: `## Above the marina

The penthouse occupies the top two floors of a well-run community built in 2008. The living floor is glazed on three sides, so the marina and the boats are part of the room; the roof terrace above is arranged for outdoor dining and late sun.

## Details

- Three bedrooms, three bathrooms, all on one level
- 90 m² of private terrace with pergola, outdoor kitchen and shower
- Communal pool and garden, gated with 24-hour concierge
- Two parking spaces and a store room in the basement

## Location

Plaza Antonio Banderas, El Corte Inglés and the beach are all within a five-minute walk, and Málaga airport is 50 minutes by car.

*Currently reserved. Enquiries for similar penthouses along the marina are welcome.*`,
    createdAt: '2026-02-02T11:00:00.000Z',
    updatedAt: '2026-05-21T14:05:00.000Z',
    publishedAt: '2026-02-03T10:00:00.000Z',
  },
  {
    title: 'Front-line golf villa in Nueva Andalucía',
    slug: 'front-line-golf-villa-nueva-andalucia',
    refCode: 'LBA-0424',
    status: 'published',
    availability: 'available',
    operation: 'sale',
    type: 'villa',
    area: 'Nueva Andalucía',
    district: 'Golf Valley',
    price: 3150000,
    priceLabel: null,
    beds: 4,
    baths: 5,
    buildArea: 410,
    terraceArea: 120,
    plotArea: 1020,
    yearBuilt: 2004,
    energyRating: 'C',
    features: ['Golf view', 'Private pool', 'Garage', 'Gated community', 'Furnished', 'Garden'],
    images: [
      {
        url: '/uploads/residence-golf-lake.webp',
        alt: 'Golf course with a lake and cypress trees',
      },
      {
        url: '/uploads/residence-infinity-pool.webp',
        alt: 'Covered terrace with sofas and an infinity pool over the sea',
      },
      {
        url: '/uploads/residence-villa-terrace.webp',
        alt: 'Villa terrace with a pool and views',
      },
      {
        url: '/uploads/residence-garden-terrace.webp',
        alt: 'Mediterranean garden terrace',
      },
    ],
    featured: true,
    featuredRank: 4,
    excerpt:
      'Four bedrooms, a south-facing pool and uninterrupted views across the fairway and lake of one of the valley’s best-known courses.',
    descriptionMarkdown: `## Front line, south facing

A single-storey villa on the first line of the golf course, built in 2004 and renovated in 2023. The living rooms and the principal suite face the fairway and the lake beyond; the second wing holds three further bedrooms for family and guests.

## Accommodation

- Four bedrooms, five bathrooms
- Open-plan living and dining with a covered terrace running the length of the house
- Kitchen with island and breakfast area
- Guest cloakroom, laundry and garage for two cars

## The garden

A heated pool with a shallow shelf, lawns, and mature palms and cypresses that give complete privacy from the neighbouring properties. Golf membership is available separately, and the clubhouse is a four-minute walk.`,
    createdAt: '2026-03-09T09:15:00.000Z',
    updatedAt: '2026-06-20T08:45:00.000Z',
    publishedAt: '2026-03-10T09:00:00.000Z',
  },
  {
    title: 'Sea-view apartment beside La Malagueta, Málaga',
    slug: 'sea-view-apartment-la-malagueta',
    refCode: 'LBA-0425',
    status: 'published',
    availability: 'available',
    operation: 'sale',
    type: 'apartment',
    area: 'Málaga',
    district: 'La Malagueta',
    price: 685000,
    priceLabel: 'from',
    beds: 2,
    baths: 2,
    buildArea: 118,
    terraceArea: 30,
    plotArea: 0,
    yearBuilt: 1999,
    energyRating: 'D',
    features: ['Sea view', 'Communal pool', 'Lift', 'Garage', 'Walk to beach', 'Renovated'],
    images: [
      {
        url: '/uploads/residence-calm-living.webp',
        alt: 'Calm living room looking out to the garden',
      },
      {
        url: '/uploads/residence-garden-terrace.webp',
        alt: 'Mediterranean garden terrace',
      },
      {
        url: '/uploads/residence-infinity-sunset.webp',
        alt: 'Pool terrace at sunset above the sea',
      },
      {
        url: '/uploads/residence-villa-terrace.webp',
        alt: 'Terrace with a pool and views',
      },
    ],
    featured: false,
    featuredRank: 100,
    excerpt:
      'A bright two-bedroom apartment a block from the beach in Málaga, with a covered terrace, communal pool and parking.',
    descriptionMarkdown: `## City life, with the sea in front

Málaga has become the most interesting city on the coast, and this apartment sits a block behind the beach at La Malagueta: morning swims, the Pompidou and the old town all within walking distance.

## The apartment

- Two bedrooms and two bathrooms, one en suite
- South-facing covered terrace with sea views
- Open living, dining and kitchen, fully reformed in 2024
- Ducted air conditioning, double glazing and a lift to the garage

## Practical notes

Community fees are modest and the building is well maintained. A parking space and a store room are included in the price, which is genuinely useful in this part of the city.`,
    createdAt: '2026-06-01T07:30:00.000Z',
    updatedAt: '2026-06-28T12:00:00.000Z',
    publishedAt: '2026-06-28T12:00:00.000Z',
  },
  {
    title: 'Architect-designed villa above Sotogrande',
    slug: 'architect-villa-sotogrande',
    refCode: 'LBA-0426',
    status: 'published',
    availability: 'available',
    operation: 'sale',
    type: 'villa',
    area: 'Sotogrande',
    district: 'Kings and Queens',
    price: null,
    priceLabel: null,
    beds: 7,
    baths: 8,
    buildArea: 980,
    terraceArea: 320,
    plotArea: 3400,
    yearBuilt: 2024,
    energyRating: 'A',
    features: ['Sea view', 'Private pool', 'Garden', 'Gym', 'Spa', 'Gated community', 'New build', 'Guest apartment'],
    images: [
      {
        url: '/uploads/residence-infinity-sunset.webp',
        alt: 'Infinity pool and terrace at sunset above the sea',
      },
      {
        url: '/uploads/residence-golf-lake.webp',
        alt: 'Golf course with a lake and cypress trees',
      },
      {
        url: '/uploads/residence-garden-lounge.webp',
        alt: 'Living room open to a garden with olive and cypress trees',
      },
      {
        url: '/uploads/residence-infinity-pool.webp',
        alt: 'Covered terrace with sofas and an infinity pool over the sea',
      },
    ],
    featured: true,
    featuredRank: 2,
    excerpt:
      'A seven-bedroom house of stone and glass, completed in 2024, with a spa, a gym, and views over the marina and the strait.',
    descriptionMarkdown: `## Stone, glass and light

The house was designed for a family who wanted to live outside: every principal room opens directly onto stone terraces, and the pool runs along the southern edge of the plot so that the sea is always in view.

## Accommodation

- Seven bedrooms, eight bathrooms, over two floors and a lower spa level
- Indoor pool, gym, sauna and a treatment room
- Cinema, wine cellar and a separate guest casita
- Staff accommodation with its own entrance

## The plot

3,400 m² of landscaped grounds with mature olives, cypresses and a kitchen garden. The property is offered **fully furnished**, and the price is available on application for reasons of confidentiality. Viewings are accompanied and strictly by appointment.`,
    createdAt: '2026-04-14T10:40:00.000Z',
    updatedAt: '2026-06-11T15:10:00.000Z',
    publishedAt: '2026-04-15T09:00:00.000Z',
  },
  {
    title: 'Townhouse a short walk from San Pedro beach',
    slug: 'townhouse-san-pedro-alcantara',
    refCode: 'LBA-0427',
    status: 'draft',
    availability: 'available',
    operation: 'sale',
    type: 'townhouse',
    area: 'San Pedro de Alcántara',
    district: 'Playa',
    price: 540000,
    priceLabel: null,
    beds: 3,
    baths: 2,
    buildArea: 165,
    terraceArea: 40,
    plotArea: 180,
    yearBuilt: 1996,
    energyRating: 'E',
    features: ['Communal pool', 'Garden', 'Walk to beach', 'Garage'],
    images: [
      {
        url: '/uploads/residence-calm-living.webp',
        alt: 'Placeholder image for a draft listing',
      },
    ],
    featured: false,
    featuredRank: 100,
    excerpt: 'Three-bedroom townhouse with a private garden, two minutes from the seafront promenade.',
    descriptionMarkdown: `Draft listing: copy, photography and the energy certificate are still to be supplied by the vendor.

- Three bedrooms, two bathrooms
- Private garden and terrace
- Community pool`,
    createdAt: '2026-07-02T09:00:00.000Z',
    updatedAt: '2026-07-02T09:00:00.000Z',
    publishedAt: null,
  },
];

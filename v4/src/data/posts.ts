export type Post = {
  slug: string
  title: string
  excerpt: string
  topic: string
  date: string
  readingTime: string
  cover: string
  imageAlt: string
  author: string
  body: string
}

export const posts: Post[] = [
  {
    slug: 'buying-property-in-spain-as-a-foreign-buyer-what-you-should-know-before-signing',
    title:
      'Buying property in Spain as a foreign buyer: what to know before signing anything',
    excerpt:
      'What to check before you sign: the property, the seller, the title, the taxes and the practical steps between an offer and the keys.',
    topic: 'Buying',
    date: '5 November 2026',
    readingTime: '6 minute read',
    cover: '/img/article-foreign-640.webp',
    imageAlt: 'Mediterranean villa terrace with a pool and sea view',
    author: 'Legal Boutique Advisers',
    body: `Buying a home in Spain is a clear process once the order of events is clear. A reservation contract, a private purchase contract and the public deed each do a different job. The most common problems come from skipping the checks that belong before the first payment.

## Before you make an offer

Ask for the nota simple from the Land Registry. It confirms who owns the property, which charges or mortgages are registered and whether a court order or planning note affects it. Compare the registry description with the reality of the house and the town hall records.

A property in Marbella can be legal on paper but have an extension that was never approved. Our lawyers review the planning files, the certificate of habitability where it applies and the community of owners accounts before a client commits.

## The reservation contract

The reservation payment should be modest and should clearly state the price the seller is willing to accept for a fixed period. It should say what happens if the buyer withdraws, if the seller changes their mind and if the due diligence finds a serious problem. Never send money to a personal account without confirming the contract terms first.

## Due diligence and completion

During the review period we check taxes, utility debts, building licences, tenant rights and any lease. For non-resident buyers the purchase usually requires a Nota 1 tax number, a Spanish bank account and funds sent from an account held in the buyer's own name. Proof of provenance matters for the bank and for future tax reviews.

At the notary the buyer pays the remaining price and receives the public deed. After completion, the property must be registered in the Land Registry and the transfer taxes paid within the local deadline. We handle the whole sequence so that a client can concentrate on the move, not on forms.

If something looks unusual, ask before signing. A short conversation at the right moment is always cheaper than repairing a contract later.`,
  },
  {
    slug: 'buying-a-home-in-spain-what-belgian-buyers-should-know',
    title: 'Buying a home in Spain: what Belgian buyers should know',
    excerpt:
      'A practical note for Belgian buyers on Spanish purchase steps, taxes and the questions that most often come up before signing.',
    topic: 'Buying',
    date: '5 November 2026',
    readingTime: '5 minute read',
    cover: '/img/article-belgian-640.webp',
    imageAlt: 'Quiet Spanish street with whitewashed houses and sun',
    author: 'Legal Boutique Advisers',
    body: `Belgian buyers often start with the same questions: how does the Spanish purchase contract work next to the one they know at home, and what will they owe in tax? The structure is straightforward when the steps are planned together.

## Purchase steps

A Spanish purchase usually begins with a reservation, followed by a private contract (contrato privado de compraventa) and ending with the public deed at the notary. The reservation fixes the price for a short period while the seller removes the property from the market. Our team checks the Land Registry, planning and community documents during that window.

## Tax and ownership

Transfer tax in Andalusia and VAT on new builds are calculated on different bases, and the buyer must pay the right one. Annual property tax (IBI) is paid by whoever owns the house on 1 January. A Belgian owner also needs a Spanish tax number to buy, sell or operate a bank account.

If the home will be used by the family for part of the year, local short-let rules and community restrictions should be checked before purchase. We also advise on Wills so that the Spanish property passes in the way the family intends.

## Working across both countries

A Belgian Will does not always cover Spanish immovable property cleanly. It is common to use one Will for Belgium and a separate Spanish Will, coordinated so neither contradicts the other. We work with a client's own advisers and keep the Spanish side in plain language.

If you are buying from Brussels or Antwerp, the whole review can be completed remotely. We meet by video, review documents with electronic comments and arrange the notary appointment when the time is right.`,
  },
  {
    slug: 'introducing-legal-boutique-advisers-lawyers-property-advisers-in-marbella',
    title:
      'Introducing Legal Boutique Advisers: lawyers and property advisers in Marbella',
    excerpt:
      'A boutique law firm, real estate agency and property management company working as one team for international clients in Spain.',
    topic: 'News',
    date: '3 September 2026',
    readingTime: '4 minute read',
    cover: '/img/article-introducing-640.webp',
    imageAlt: 'The Legal Boutique Advisers team in their Marbella office',
    author: 'Legal Boutique Advisers',
    body: `Legal Boutique Advisers was founded on a simple idea: a client buying, owning or moving to a home in Spain should not have to phone three different offices to get a straight answer.

## One team, three disciplines

Our lawyers have advised private and international clients in Spain for more than 25 years. Alongside them, our property and private client advisers help clients find a home, understand the numbers and settle into local life. The teams sit in the same office and work on the same matter from the first conversation.

## A boutique approach

We keep our client list small enough that every file is known by the person leading it. That means fewer handovers, quicker decisions and advice that takes account of the whole picture: the property, the tax, the family and the years ahead.

## Where we work

We are based in Marbella and advise clients across the Costa del Sol and the rest of Spain. If you are buying from abroad, we can manage the review remotely and meet you at the notary when you arrive.

The next time you have a question about a property, a contract or a move, call us first. We will tell you whether it is a legal question, a property question, or both.`,
  },
]

export function findPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}

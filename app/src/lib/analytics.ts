import { initializeAnalytics, isSupported, logEvent, setConsent, type Analytics } from 'firebase/analytics'
import { getApp } from './firebase'

// Only the live site reports: localhost, `npm run review`, lba-dev and PR preview
// channels (`<site>--<channel>-<hash>.web.app`) would otherwise pollute the GA4 property.
const LIVE_DOMAINS = ['legalboutiqueadvisers.com', 'mariselacastro.com']
export const isLiveHost = (host: string) =>
  host === 'legal-boutique-advisers-bf25a.web.app' ||
  LIVE_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`))

const CONSENT_KEY = 'lba-consent'
export type ConsentChoice = 'granted' | 'denied'
export const OPEN_CONSENT_EVENT = 'lba:open-consent'

/** Stored banner choice; anything else means the visitor has not chosen yet. */
export const parseConsent = (value: string | null): ConsentChoice | null =>
  value === 'granted' || value === 'denied' ? value : null

export function storedConsent(): ConsentChoice | null {
  try {
    return parseConsent(localStorage.getItem(CONSENT_KEY))
  } catch {
    return null
  }
}

// Basic consent mode: GA only loads after the visitor accepts the banner. The previous
// denied-default setup sent cookieless pings, but GA4 withholds those from reports unless
// behavioural modelling is eligible (1,000 daily consenting users), which this site never
// reaches — so they were invisible. Declining or ignoring the banner now loads nothing.
let analytics: Analytics | null = null
let status: 'idle' | 'loading' | 'ready' | 'off' = 'idle'
let initPromise: Promise<void> | null = null
const queued: Array<() => void> = []

const consentSettings = (analyticsStorage: ConsentChoice) => ({
  ad_storage: 'denied' as const,
  ad_user_data: 'denied' as const,
  ad_personalization: 'denied' as const,
  analytics_storage: analyticsStorage,
})

function startAnalytics(): Promise<void> {
  if (initPromise) return initPromise
  status = 'loading'
  const p = (async () => {
    if (!isLiveHost(window.location.hostname) || !(await isSupported())) {
      status = 'off'
      queued.length = 0
      return
    }
    if (storedConsent() !== 'granted') {
      status = 'off'
      queued.length = 0
      return
    }
    setConsent(consentSettings('granted'))
    // The router logs every page_view, including the first; gtag's own page_view would
    // double count once "Page changes based on browser history events" is off.
    analytics = initializeAnalytics(getApp(), { config: { send_page_view: false } })
    watchContactLinks()
    status = 'ready'
    queued.splice(0).forEach((run) => run())
  })()
  initPromise = p.finally(() => {
    if (!analytics) initPromise = null
  })
  return initPromise
}

export function initAnalytics() {
  return storedConsent() === 'granted' ? startAnalytics() : Promise.resolve()
}

/** Record a page_view for the current URL. Called by the router and when consent is granted. */
export function pageView() {
  track('page_view', { page_location: window.location.href, page_title: document.title })
}

/** Store the banner choice and either start/stop GA or withdraw the existing cookies. */
export function setAnalyticsConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice)
  } catch {
    /* private mode */
  }
  if (choice === 'granted') {
    const wasReady = status === 'ready'
    if (analytics) setConsent(consentSettings('granted'))
    void startAnalytics().then(() => {
      if (!analytics) return
      status = 'ready'
      if (!wasReady) pageView()
    })
    return
  }
  if (analytics) setConsent(consentSettings('denied'))
  status = 'off'
  queued.length = 0
  clearAnalyticsCookies()
}

/** Reopen the banner (footer "Cookie settings"). */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))
}

/** Custom GA4 event, e.g. track('generate_lead', { method: 'enquiry-form' }). */
export function track(name: string, params: Record<string, unknown> = {}) {
  // The site is trilingual: GA4's built-in `language` is the browser locale, which
  // mislabels a French speaker reading the Spanish page.
  const payload = { page_language: document.documentElement.lang || 'en', ...params }
  const run = () => {
    if (analytics && status === 'ready') logEvent(analytics, name, payload)
  }
  if (status === 'ready') run()
  else if (status === 'loading') queued.push(run)
}

function clearAnalyticsCookies() {
  const host = window.location.hostname.replace(/^www\./, '')
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0].trim()
    if (name !== '_ga' && !name.startsWith('_ga_')) continue
    document.cookie = `${name}=; Max-Age=0; path=/`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${host}`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`
  }
}

// WhatsApp, phone and email are lead paths that never reach the form, and enhanced
// measurement does not see `tel:`/`mailto:` navigations.
function watchContactLinks() {
  document.addEventListener(
    'click',
    (event) => {
      const anchor = (event.target as Element | null)?.closest?.('a[href]')
      const href = anchor?.getAttribute('href') ?? ''
      const method = href.startsWith('tel:')
        ? 'tel'
        : href.startsWith('mailto:')
          ? 'mailto'
          : href.includes('wa.me')
            ? 'whatsapp'
            : null
      if (method) track('contact_click', { method })
    },
    true,
  )
}

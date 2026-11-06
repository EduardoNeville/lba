import { initializeAnalytics, isSupported, logEvent, setConsent, type Analytics } from 'firebase/analytics'
import { getApp } from './firebase'

// Only the live site reports: localhost, `npm run review`, lba-dev and PR preview
// channels (`<site>--<channel>-<hash>.web.app`) would otherwise pollute the GA4 property.
const LIVE_DOMAINS = ['legalboutiqueadvisers.com', 'mariselacastro.com']
export const isLiveHost = (host: string) =>
  host === 'legal-boutique-advisers-bf25a.web.app' ||
  LIVE_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`))

let analytics: Analytics | null = null
const queued: Array<() => void> = []

/**
 * Cookieless GA4: consent defaults denied and no GA4 storage, so the privacy policy's
 * "no cookies" holds and no banner is needed. Page views, sessions, referrers and utm_*
 * campaigns are still recorded in aggregate; user-level reports and remarketing are not.
 * Firebase Installations does keep a pseudonymous id in IndexedDB (not a cookie) — switch
 * to plain gtag.js if legal review says even that needs consent.
 */
export async function initAnalytics() {
  if (!isLiveHost(window.location.hostname) || !(await isSupported())) return
  // Queued as gtag's `consent default`, so it lands before the first config call.
  setConsent({ ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' })
  // gtag emits page_view on load and on every history change (enhanced measurement, on by
  // default), with the full URL in page_location — so utm_* on a campaign link is attributed
  // and the router has nothing to log. Don't add a manual page_view without turning that off.
  analytics = initializeAnalytics(getApp(), { config: { client_storage: 'none' } })
  watchContactLinks()
  queued.splice(0).forEach((run) => run())
}

/** Custom GA4 event, e.g. track('generate_lead', { method: 'enquiry-form' }). */
export function track(name: string, params: Record<string, unknown> = {}) {
  // The site is trilingual: GA4's built-in `language` is the browser locale, which
  // mislabels a French speaker reading the Spanish page.
  const payload = { page_language: document.documentElement.lang || 'en', ...params }
  const run = () => { if (analytics) logEvent(analytics, name, payload) }
  if (analytics) run()
  else queued.push(run)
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

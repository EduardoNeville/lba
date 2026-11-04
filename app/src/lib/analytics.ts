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
 * Cookieless GA4: no cookies, no browser storage, consent defaults denied — which is
 * what the privacy policy promises ("we do not use cookies"), so no banner is needed.
 * Page views, sessions, referrers and utm_* campaigns are still recorded in aggregate;
 * user-level reports, cross-session journeys and remarketing are not. Add a consent
 * banner and drop both guards before any of that is needed.
 */
export async function initAnalytics() {
  if (!isLiveHost(window.location.hostname) || !(await isSupported())) return
  // Queued as gtag's `consent default`, so it lands before the first config call.
  setConsent({ ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' })
  // gtag emits page_view on load and on every history change (enhanced measurement, on by
  // default), with the full URL in page_location — so utm_* on a campaign link is attributed
  // and the router has nothing to log. Don't add a manual page_view without turning that off.
  analytics = initializeAnalytics(getApp(), { config: { client_storage: 'none' } })
  queued.splice(0).forEach((run) => run())
}

/** Custom GA4 event, e.g. track('generate_lead', { method: 'enquiry-form' }). */
export function track(name: string, params: Record<string, unknown> = {}) {
  const run = () => { if (analytics) logEvent(analytics, name, params) }
  if (analytics) run()
  else queued.push(run)
}

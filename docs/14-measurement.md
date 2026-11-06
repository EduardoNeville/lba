# 14 — Measurement & monitoring runbook

What is now automated in code/infra, and the short list of things only a human with
console access can finish. Ordered by value per minute of setup.

## Already done (no action needed)

| Thing | Where it lives |
|---|---|
| GA4 page views, cookieless, UTM-ready | `app/src/lib/analytics.ts`, `app/src/lib/firebase.ts` |
| `generate_lead` on a confirmed enquiry | `app/src/pages/InquiryPage.tsx` |
| `contact_click` (WhatsApp / tel / mailto) | delegated listener in `app/src/lib/analytics.ts` |
| `form_error` (validation + submit failures) | `app/src/pages/InquiryPage.tsx` |
| `page_not_found` | `app/src/pages/NotFoundPage.tsx` |
| `language_switch` + `page_language` on every custom event | `app/src/lib/lang.tsx`, `app/src/lib/analytics.ts` |
| Error reporting wired, **inactive until a DSN exists** | `app/src/lib/observability.ts` |
| Uptime checks on `/` and `/inquiry` (60 s, 3 regions, SSL validated) | Cloud Monitoring, project `legal-boutique-advisers-bf25a` |
| Alert policy "Site down: legalboutiqueadvisers.com" | Cloud Monitoring |
| Log metric `enquiry_email_failed` + alert | Cloud Logging / Monitoring |

Host allowlist: only `legalboutiqueadvisers.com`, `mariselacastro.com` and the `.web.app`
production host report. Localhost, `lba-dev` and PR preview channels stay silent.

## 1. Google Search Console (biggest missing signal, ~30 min)

GA4 can only see what happens after a click. Queries, impressions, CTR and indexing
live in GSC, cost nothing and need no cookie banner.

1. Add a **Domain property** for `legalboutiqueadvisers.com` (covers every subdomain).
2. Choose **DNS verification** and add the `google-site-verification=…` TXT record at the
   registrar. Do **not** use the HTML-file method: the catch-all rewrite
   (`"**" → "/index.html"` in `app/firebase.json`) answers 200 with the app shell for any
   missing file, which is the classic way this verification fails on Firebase.
3. Submit `https://legalboutiqueadvisers.com/sitemap.xml`.
4. Check **Page indexing** after a week.

Known gap: `app/public/sitemap.xml` lists only the 10 static routes. Journal posts
(`/blog/<slug>`) are Firestore-driven and are **not** in the sitemap, so GSC will never
report them. Add them at publish time, or generate the sitemap in Cloud Functions later.

## 2. Google Business Profile (~1 h, no code)

For a Marbella firm the highest-intent searches resolve in the local pack, where the lead
calls or taps directions without ever loading the site — invisible to GA4, visible as
`CALL_CLICKS` / `BUSINESS_DIRECTION_REQUESTS` in Profile performance.

- Verify the profile, set the primary category (Legal services), hours, services, photos.
- Keep the name/address/phone identical to the footer and the JSON-LD.
- Download Performance as CSV monthly; the API needs Basic API Access approval and has no
  keyword metric (the query list is UI/CSV only).
- Not available in Spain: Local Services Ads has no legal category.

## 3. Sentry (error reporting) — 15 min, then it is automatic

The enquiry-form bug of 2026‑11‑04 (``Unsupported field value: undefined``) was swallowed by
`catch` and produced no signal anywhere. `reportError()` is already called from
`submitInquiry`'s catch; it does nothing until a DSN exists.

1. Create an org in the **EU region** (cannot be changed later) and a browser JS project.
2. Copy the DSN — it must end in `ingest.de.sentry.io`.
3. Set `VITE_SENTRY_DSN` in `app/.env.production` (or as a GitHub Actions variable) and deploy.
4. In project settings: *Prevent storing of IP addresses* on, *IP geolocation* off, no replay
   integration (the code never adds one).

Configuration already in `observability.ts`: `sendDefaultPii: false`, `tracesSampleRate: 0`,
`beforeSend` strips `user` and request cookies/headers. The SDK is a **separate lazy chunk**:
with no DSN, it is not in the bundle at all.

## 4. GA4 console settings (10 min, cannot be scripted)

- **Admin → Events → `generate_lead` → Mark as key event.** Without this it is just an event.
- **Admin → Custom definitions → create event-scoped dimensions** for the parameters in use:
  `page_language`, `method`, `error_type`, `field_name`, `page_path`. They take 24–48 h.
- **Admin → Data settings → Data retention → 14 months.**
- **Admin → Data streams → Enhanced measurement → Page views → "Page changes based on
  browser history events" must stay ON** — that is what counts SPA route changes. Do not add
  a manual `page_view`; `send_page_view:false` does not suppress history page views and you
  will double count.
- Leave **Google Signals, audiences, remarketing and predictive metrics off** — empty at this
  volume and they add consent exposure.

### Watch this first

The site runs GA4 with `analytics_storage: 'denied'`. Google documents that cookieless pings
are stripped of client/session IDs and that modelled reporting needs ≥1,000 denied events/day
for 7 days — this site sees ~20–50/day, so it will never qualify. Expect the **Events report
and Realtime to work, user-level/retention reports not to**. If page views show in Realtime but
not in the Pages report, that is the consent mode, not a broken tag: the choice is then a
consent banner, or dropping the `denied` default (the profile test wrote no `_ga` cookie even
so, but that flag is undocumented in GA4 and should not be relied on legally).

## 5. Deliberately not enabled

| Tool | Why not |
|---|---|
| Session replay (Clarity, Hotjar, LogRocket, Sentry Replay) | Records DOM and form input — explicit opt-in needed, and it would capture the enquiry text |
| Meta Pixel / LinkedIn Insight Tag | No paid campaigns; pure consent liability |
| Firebase Performance Monitoring (web) | Beta, no SLA, no error capture — answers neither question |
| Looker Studio dashboard | GA4 caches 12 h and has 2–6 h intraday lag; revisit once GSC has 2–3 months of data |
| Bing Webmaster / IndexNow | ~3.9 % of Spanish search; 15 min via GSC import if ever worth it |

## Verify after deploying the next build

1. GA4 → Realtime: `page_view` on `/`, `contact_click` after tapping the footer WhatsApp link,
   `language_switch` after changing FR/ES, `form_error` after submitting the form empty.
2. Cloud Monitoring → Uptime: both checks green.
3. Accept the notification-channel verification email Google just sent, otherwise alerts go nowhere.

// Error reporting, loaded only when a DSN is configured: no DSN, no bundle chunk,
// no network. Error-only — no tracing, no replay, no PII (see the note in docs/14).
type Sentry = typeof import('@sentry/browser')

let loading: Promise<Sentry> | null = null

function load(): Promise<Sentry> {
  loading ??= import('@sentry/browser').then((Sentry) => {
    Sentry.init({
      dsn: import.meta.env.VITE_SENTRY_DSN,
      environment: import.meta.env.MODE,
      sendDefaultPii: false, // no IPs, no cookies, no user identity
      tracesSampleRate: 0, // errors only
      maxBreadcrumbs: 20,
      beforeSend(event) {
        delete event.user
        if (event.request) event.request = { url: event.request.url }
        return event
      },
    })
    return Sentry
  })
  return loading
}

export function initObservability() {
  if (import.meta.env.VITE_SENTRY_DSN) void load()
}

/** Report a caught error; the SDK never throws into the caller. */
export function reportError(error: unknown, context?: Record<string, unknown>) {
  if (!import.meta.env.VITE_SENTRY_DSN) return
  void load().then((Sentry) => Sentry.captureException(error, { extra: context }))
}

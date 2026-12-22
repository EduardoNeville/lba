import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { OPEN_CONSENT_EVENT, setAnalyticsConsent, storedConsent } from '../../lib/analytics'
import { useUi } from '../../lib/nav'

export function ConsentBanner() {
  const ui = useUi()
  const [open, setOpen] = useState(() => storedConsent() === null)

  useEffect(() => {
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_CONSENT_EVENT, reopen)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen)
  }, [])

  if (!open) return null

  const choose = (choice: 'granted' | 'denied') => {
    setAnalyticsConsent(choice)
    setOpen(false)
  }

  return (
    <section
      aria-label={ui.cookieSettings}
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-hairline bg-cream/95 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur md:px-10"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[70ch] text-[12px] leading-relaxed text-taupe">
          {ui.consentText}{' '}
          <Link to="/privacy" className="text-oxblood underline underline-offset-4 transition-colors hover:text-ink">
            {ui.consentPrivacy}
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="micro border border-ink px-5 py-2.5 text-[10px] transition-colors hover:bg-ink hover:text-cream"
          >
            {ui.consentDecline}
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="micro bg-oxblood px-5 py-2.5 text-[10px] text-cream transition-colors hover:bg-ink"
          >
            {ui.consentAccept}
          </button>
        </div>
      </div>
    </section>
  )
}

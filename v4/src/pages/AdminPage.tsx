import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { adminLogin, adminMe, clearAdminToken } from '../lib/api'
import JournalManager from '../components/admin/JournalManager'
import ResidencesManager from '../components/admin/ResidencesManager'
import EnquiriesPanel from '../components/admin/EnquiriesPanel'
import '../admin.css'

const TABS = [
  { id: 'journal', label: 'Journal', component: JournalManager },
  { id: 'residences', label: 'Residences', component: ResidencesManager },
  { id: 'enquiries', label: 'Enquiries', component: EnquiriesPanel },
] as const

function initialToken() {
  try {
    return sessionStorage.getItem('lba-admin-token') || ''
  } catch {
    return ''
  }
}

export default function AdminPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [token, setToken] = useState(initialToken)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [signedIn, setSignedIn] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const tab = searchParams.get('tab') || 'journal'
  const Current = TABS.find((item) => item.id === tab)?.component || JournalManager

  useEffect(() => {
    document.title = 'Admin · Legal Boutique Advisers'
    let active = true
    if (!token) return
    adminMe()
      .then(() => {
        if (active) setSignedIn(true)
      })
      .catch(() => {
        if (!active) return
        clearAdminToken()
        setToken('')
        setSignedIn(false)
      })
    return () => {
      active = false
    }
  }, [token])

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const result = await adminLogin(email.trim(), password)
      setToken(result.token)
      setSignedIn(true)
      setPassword('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in.')
    } finally {
      setBusy(false)
    }
  }

  const signOut = () => {
    clearAdminToken()
    setToken('')
    setSignedIn(false)
  }

  if (!signedIn) {
    return (
      <section className="admin-page admin-page--login s-paper">
        <div className="container">
          <div className="admin-login">
            <p className="admin-eyebrow">Admin</p>
            <h1 className="admin-title">Sign in</h1>
            <p className="admin-lede">Manage the journal, residences and enquiries.</p>
            <form className="admin-form" onSubmit={onSubmit}>
              <label className="admin-field">
                <span className="admin-label">Email</span>
                <input
                  className="admin-input"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@legalboutiqueadvisers.com"
                  autoComplete="username"
                  required
                />
              </label>
              <label className="admin-field">
                <span className="admin-label">Password</span>
                <input
                  className="admin-input"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />
              </label>
              {error && (
                <p className="admin-notice admin-notice--error" role="alert">
                  {error}
                </p>
              )}
              <div className="admin-form__actions">
                <button className="admin-btn admin-btn--primary" type="submit" disabled={busy}>
                  {busy ? 'Signing in...' : 'Sign in'}
                </button>
              </div>
            </form>
            <p className="admin-login__back">
              <Link className="link-underline" to="/">
                Back to website
              </Link>
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="admin-page s-paper">
      <div className="container admin-shell">
        <header className="admin-header">
          <div>
            <p className="admin-eyebrow">Admin</p>
            <h1 className="admin-title">Workspace</h1>
            <p className="admin-lede">Manage the journal, residences and enquiries.</p>
          </div>
          <div className="admin-header__actions">
            <Link className="admin-btn admin-btn--outline" to="/">
              Back to website
            </Link>
            <button className="admin-btn admin-btn--outline" type="button" onClick={signOut}>
              Sign out
            </button>
          </div>
        </header>

        <nav className="admin-tabs" aria-label="Admin sections">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`admin-tab${tab === item.id ? ' admin-tab--active' : ''}`}
              onClick={() => setSearchParams({ tab: item.id })}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <Current />
      </div>
    </section>
  )
}

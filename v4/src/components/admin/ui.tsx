import type { ReactNode } from 'react'

export function AdminPanel({
  title,
  children,
  actions,
}: {
  title: string
  children: ReactNode
  actions?: ReactNode
}) {
  return (
    <section className="admin-panel">
      <div className="admin-panel__head">
        <h2 className="admin-section-title">{title}</h2>
        {actions}
      </div>
      {children}
    </section>
  )
}

export function AdminField({
  label,
  children,
  hint,
}: {
  label: string
  children: ReactNode
  hint?: string
}) {
  return (
    <label className="admin-field">
      <span className="admin-label">{label}</span>
      {children}
      {hint && <span className="admin-hint">{hint}</span>}
    </label>
  )
}

export function AdminNotice({ tone = 'neutral', children }: { tone?: 'neutral' | 'error' | 'success'; children: ReactNode }) {
  return <p className={`admin-notice admin-notice--${tone}`}>{children}</p>
}

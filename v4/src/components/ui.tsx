import type { ReactNode } from 'react'

type IconProps = {
  name: string
  className?: string
}

export function Icon({ name, className = '' }: IconProps) {
  return (
    <svg className={`ic ${className}`.trim()} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <span className={`arrow ${className}`.trim()} aria-hidden="true">
      <span className="arrow__ic">
        <Icon name="i-arrow" />
        <Icon name="i-arrow" />
      </span>
    </span>
  )
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`container ${className}`.trim()}>{children}</div>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="label">{children}</p>
}

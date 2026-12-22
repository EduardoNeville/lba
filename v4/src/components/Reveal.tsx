import type { ElementType, ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  variant?: 'rise' | 'fade' | 'lines' | 'photo' | 'group' | 'side'
  delay?: number
  id?: string
}

export function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  variant = 'rise',
  delay = 0,
  id,
}: RevealProps) {
  return (
    <Tag
      id={id}
      className={className}
      data-reveal={variant}
      style={delay ? ({ '--i': delay } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}

export default Reveal

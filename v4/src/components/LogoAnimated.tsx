import { useEffect, useState, type CSSProperties } from 'react'
import {
  LOGO_DISSECT_VIEWBOX,
  LOGO_GLYPHS,
  LOGO_VIEWBOX,
} from '../assets/logoParts'
import './logo-animated.css'

export type LogoAnimatedMode = 'rest' | 'entrance' | 'bounce' | 'draw'

type LogoAnimatedProps = {
  className?: string
  mode: LogoAnimatedMode
  playKey: number
  dissect?: boolean
  markOnly?: boolean
}

const MONOGRAM_GLYPHS = LOGO_GLYPHS.filter((glyph) => glyph.group === 'monogram')
const MONOGRAM_VIEWBOX = '758 625 597 295'
const MONOGRAM_DISSECT_VIEWBOX = '650 610 840 325'

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return reduced
}

export function LogoAnimated({
  className,
  mode,
  playKey,
  dissect = false,
  markOnly = false,
}: LogoAnimatedProps) {
  const reduced = useReducedMotion()
  const glyphs = markOnly ? MONOGRAM_GLYPHS : LOGO_GLYPHS
  const effectiveMode = reduced ? 'rest' : mode
  const viewBox = markOnly
    ? dissect
      ? MONOGRAM_DISSECT_VIEWBOX
      : MONOGRAM_VIEWBOX
    : dissect
      ? LOGO_DISSECT_VIEWBOX
      : LOGO_VIEWBOX
  const classes = [
    'lba-anim',
    `lba-anim--${effectiveMode}`,
    dissect ? 'lba-anim--dissect' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <svg
      className={classes}
      viewBox={viewBox}
      role="img"
      aria-label={markOnly ? 'LBA monogram' : 'Legal Boutique Advisers lockup'}
      data-mode={effectiveMode}
      data-play={playKey}
      data-mark-only={markOnly ? 'true' : 'false'}
      data-reduced={reduced ? 'true' : undefined}
    >
      <g
        key={`${playKey}-${markOnly ? 'mark' : 'full'}`}
        className="lba-anim__glyphs"
      >
        {glyphs.map((glyph) => (
          <g
            key={glyph.id}
            className="lba-glyph"
            data-group={glyph.group}
            style={
              {
                '--lba-index': glyph.index,
                '--lba-dx': `${dissect ? glyph.dissectDx : 0}px`,
              } as CSSProperties
            }
          >
            <g className="lba-glyph__body">
              <path className="lba-glyph__fill" d={glyph.d} />
              <path
                className="lba-glyph__stroke"
                d={glyph.d}
                pathLength={1}
                fill="none"
                stroke="currentColor"
              />
            </g>
          </g>
        ))}
      </g>
    </svg>
  )
}

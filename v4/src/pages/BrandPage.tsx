import { useEffect, useRef, useState } from 'react'
import wordmarkRaw from '../assets/brandWordmark.svg?raw'
import logoRaw from '../assets/logo-lba-mark.svg?raw'
import lockupRaw from '../assets/logo-lba.svg?raw'
import { LogoAnimated, type LogoAnimatedMode } from '../components/LogoAnimated'
import { contact } from '../data'
import '../brand.css'

const NAV_GROUPS = [
  {
    label: 'LOGO',
    items: [
      { id: 'logo', label: 'Logo files' },
      { id: 'logo-motion', label: 'Logo animation' },
      { id: 'clear-space', label: 'Clear space' },
      { id: 'logo-color', label: 'Colour variants' },
      { id: 'misuse', label: 'Misuse' },
      { id: 'downloads', label: 'Downloads' },
    ],
  },
  {
    label: 'SYSTEM',
    items: [
      { id: 'color', label: 'Colour' },
      { id: 'typography', label: 'Typography' },
      { id: 'motion', label: 'Motion' },
    ],
  },
] as const

const SECTION_IDS = NAV_GROUPS.flatMap((group) => group.items.map((item) => item.id))

const NOTES = [
  {
    title: 'Refer to Legal Boutique Advisers.',
    body: 'Documents, portals and press may use the name and both supplied logos as shown here.',
  },
  {
    title: 'Ask before co-branding.',
    body: 'Partner lockups and press material need approval before publication.',
  },
  {
    title: 'Do not alter.',
    body: 'The name and the logos are trademarks. Use the supplied files as they are.',
  },
]

const LOGO_FORMS = [
  {
    key: 'monogram',
    label: 'LBA monogram',
    short: 'Monogram',
    base: 'lba-logo',
    raw: logoRaw,
    note:
      'The standalone LBA mark. Use for avatars, favicons, app icons and tight square space where the full lockup would be too small.',
  },
  {
    key: 'lockup',
    label: 'Legal Boutique Advisers lockup',
    short: 'Lockup',
    base: 'lba-lockup',
    raw: lockupRaw,
    note:
      'The primary Legal Boutique Advisers signature: the LBA monogram over LEGAL BOUTIQUE ADVISERS. Use wherever the brand has room, as supplied.',
  },
  {
    key: 'wordmark',
    label: 'Wordmark alone',
    short: 'Wordmark',
    base: 'lba-wordmark',
    raw: wordmarkRaw,
    note:
      'Cropped from the bottom text of the supplied lockup for layouts that already carry the monogram separately. It is a derived asset, not a replacement for the lockup.',
  },
] as const

const LOGO_VARIANTS = [
  {
    key: 'burgundy',
    name: 'Burgundy',
    hex: '#4A1D1A',
    ground: '#FFFCF9',
    groundName: 'warm white',
    note: 'The default. Use on warm white and light paper.',
  },
  {
    key: 'ink',
    name: 'Ink',
    hex: '#242429',
    ground: '#FFFCF9',
    groundName: 'warm white',
    note: 'Single-colour print, documents and partner sheets.',
  },
  {
    key: 'warmwhite',
    name: 'Warm white',
    hex: '#FFFCF9',
    ground: '#4A1D1A',
    groundName: 'burgundy',
    note: 'Burgundy panels, dark grounds and photography.',
  },
  {
    key: 'metal',
    name: 'Rose metal',
    hex: '#C08A7C',
    ground: '#1D1D23',
    groundName: 'night',
    note: 'Charcoal and night surfaces, premium print.',
  },
] as const

const VARIANT_ORDER = [LOGO_FORMS[1], LOGO_FORMS[0], LOGO_FORMS[2]] as const

const ASSET_ROWS = LOGO_FORMS.flatMap((form) =>
  LOGO_VARIANTS.map((variant) => ({
    id: `${form.key}-${variant.key}`,
    form: form.label,
    base: form.base,
    variant: variant.key,
    colour: variant.name,
    hex: variant.hex,
    groundName: variant.groundName,
  }))
)

const CLEAR_SPACE_FORMS = [
  {
    key: 'monogram',
    label: 'LBA monogram',
    raw: logoRaw,
    ink: { x: 10.21, y: 10.19, w: 576.59, h: 274.73 },
    a: 274.73,
    inkNote: 'Ink box 577 x 275 units',
    aNote: 'A = the monogram ink height (275 units)',
  },
  {
    key: 'lockup',
    label: 'Legal Boutique Advisers lockup',
    raw: lockupRaw,
    ink: { x: 10, y: 10.19, w: 1454.06, h: 451.3 },
    a: 94,
    inkNote: 'Ink box 1454 x 451 units',
    aNote: 'A = the wordmark cap height (94 units)',
  },
  {
    key: 'wordmark',
    label: 'Wordmark alone',
    raw: wordmarkRaw,
    ink: { x: 10, y: 10, w: 1454.06, h: 116.57 },
    a: 94,
    inkNote: 'Ink box 1454 x 117 units',
    aNote: 'A = the wordmark cap height (94 units)',
  },
] as const

const CLEAR_SPACE_RULES = [
  'A is measured per form: the monogram uses its own ink height; the lockup and wordmark use the wordmark cap height.',
  'Keep a minimum of 1A clear on all four sides of the ink box.',
  'Measure from the ink box, not from the file bounds.',
  'Keep type, images, rules and other logos outside the 1A band.',
]

const COLOUR_RULES = [
  'Burgundy or ink on light grounds.',
  'Warm white or rose metal on dark or burgundy grounds.',
  'Never put burgundy on black or charcoal, and never put ink on burgundy.',
  'Show one supplied logo per instance; choose the form by the space available.',
]

const MISUSE_DONTS = [
  { key: 'stretch', art: 'lockup', caption: 'Do not stretch, squash or distort either logo.' },
  {
    key: 'separate',
    art: 'separate',
    caption: 'Do not rebuild the lockup from the monogram and wordmark or move the monogram to the side.',
  },
  { key: 'rotate', art: 'monogram', caption: 'Do not rotate or tilt the logo.' },
  { key: 'crop', art: 'wordmark', caption: 'Do not crop the artwork or clip the wordmark.' },
  { key: 'recolour', art: 'monogram', caption: 'Do not recolour outside the four approved colourways.' },
  { key: 'contrast', art: 'lockup', caption: 'Do not put burgundy on charcoal or night grounds.' },
  { key: 'shadow', art: 'monogram', caption: 'Do not add shadows, glows, outlines or boxes.' },
  { key: 'small', art: 'lockup', caption: 'Do not use the logo below 120 px wide.' },
  { key: 'box', art: 'monogram', caption: 'Do not box, badge or underline the logo.' },
  {
    key: 'retype',
    art: 'text',
    caption: 'Do not re-type LEGAL BOUTIQUE ADVISERS or substitute another font.',
  },
] as const

const MISUSE_DOS = [
  {
    key: 'default',
    art: 'lockup',
    background: '#FFFCF9',
    color: '#4A1D1A',
    caption: 'Do use the supplied lockup, unaltered, on warm white or light paper.',
  },
  {
    key: 'monogram',
    art: 'monogram',
    background: '#FFFCF9',
    color: '#4A1D1A',
    caption: 'Do drop to the monogram alone for avatars, favicons and tight square space.',
  },
  {
    key: 'dark',
    art: 'lockup',
    background: '#1D1D23',
    color: '#C08A7C',
    caption: 'Do switch to warm white or rose metal on burgundy, charcoal or night grounds.',
  },
] as const

const PALETTE = [
  { name: 'Rose metal', hex: '#C08A7C', usage: 'Dark grounds, small accents' },
  { name: 'Deep burgundy', hex: '#6D2A24', usage: 'Hover, depth, panels' },
  { name: 'Warm white', hex: '#FFFCF9', usage: 'Page ground' },
  { name: 'Warm paper', hex: '#F9F5F1', usage: 'Cards, panels' },
  { name: 'Ink', hex: '#242429', usage: 'Print and occasional contrast' },
  { name: 'Muted', hex: '#9E9E9E', usage: 'Meta, captions' },
  { name: 'Night', hex: '#1D1D23', usage: 'Dark ground, footer' },
] as const

const TOKENS = [
  { token: '--background', label: 'Background', light: '#FFFCF9', dark: '#1D1D23' },
  { token: '--background-warm', label: 'Warm surface', light: '#F9F5F1', dark: '#000000' },
  { token: '--foreground', label: 'Foreground', light: '#4A1D1A', dark: '#FFFCF9' },
  { token: '--muted', label: 'Muted text', light: '#9E9E9E', dark: '#9E9E9E' },
  { token: '--muted-bg', label: 'Muted surface', light: '#F4F4F4', dark: '#28282E' },
  { token: '--accent', label: 'Accent', light: '#4A1D1A', dark: '#C08A7C' },
  { token: '--accent-ink', label: 'On accent', light: '#FFFCF9', dark: '#1D1D23' },
] as const

const SPECIMENS = [
  {
    family: 'Mona Sans',
    tag: 'Display + text',
    weights: '200 300 400 500 600 700 800 900 (variable)',
    art: 'Legal Boutique Advisers',
    artClass: 'brand-specimen__art--sans',
    use: 'Headings, body copy, navigation and quotes.',
    file: 'Self-hosted at /fonts/MonaSansVF.ttf.',
  },
  {
    family: 'Fira Mono',
    tag: 'Labels + meta',
    weights: '400 500',
    art: 'Legal Boutique Advisers',
    artClass: 'brand-specimen__art--mono',
    use: 'Eyebrows, labels, meta, buttons and small technical notes.',
    file: 'Self-hosted at /fonts/FiraMono-400.woff2 and /fonts/FiraMono-500.woff2.',
  },
] as const

const TYPE_SCALE = [
  {
    name: 'Display',
    spec: '40 to 64 / 1.02 / -0.01em, Mona Sans 500',
    sample: 'Legal Boutique',
    className: 'brand-type__sample--display',
  },
  {
    name: 'Heading',
    spec: '24 / 1.15 / -0.01em, Mona Sans 400',
    sample: 'One trusted point of contact',
    className: 'brand-type__sample--heading',
  },
  {
    name: 'Body large',
    spec: '18 / 1.55, Mona Sans 400',
    sample: 'Lede and introductory copy.',
    className: 'brand-type__sample--body-lg',
  },
  {
    name: 'Body',
    spec: '16 / 1.6, Mona Sans 400',
    sample: 'Default body copy, the size everything else is judged against.',
    className: 'brand-type__sample--body',
  },
  {
    name: 'Label',
    spec: '11 / 1.4 / 2px, Fira Mono 500 uppercase',
    sample: 'Brand assets and guidelines',
    className: 'brand-type__sample--label',
  },
  {
    name: 'Mono / Button',
    spec: '12 / 1.4 / 2px, Fira Mono 500',
    sample: 'Download brand kit',
    className: 'brand-type__sample--mono',
  },
] as const

const TYPOGRAPHY_NOTES = [
  'Mona Sans is a variable sans, 200 to 900, used for display and reading.',
  'Fira Mono is used for labels, meta and buttons, 400 and 500.',
  'Both families are self-hosted from /fonts. No external font requests are made.',
]

function useBrandTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('lba-theme')
      if (saved) return saved === 'dark'
    } catch {
      // storage unavailable: fall back to the pre-paint theme attribute
    }
    return document.documentElement.getAttribute('data-theme') === 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try {
      localStorage.setItem('lba-theme', dark ? 'dark' : 'light')
    } catch {
      // storage unavailable: the toggle still works for this visit
    }
  }, [dark])

  return [dark, setDark] as const
}

function fallbackCopy(text: string, done: () => void) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '0'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  try {
    if (document.execCommand('copy')) done()
  } catch {
    // clipboard unavailable: nothing else to try
  }
  area.remove()
}

function useCopy(value: string, name: string, announce: (message: string) => void) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    []
  )

  const finish = () => {
    setCopied(true)
    announce(`${name} ${value} copied`)
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  const copy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).then(finish).catch(() => fallbackCopy(value, finish))
    } else {
      fallbackCopy(value, finish)
    }
  }

  return { copied, copy }
}

function PrimarySwatch({ announce }: { announce: (message: string) => void }) {
  const { copied, copy } = useCopy('#4A1D1A', 'Burgundy', announce)
  return (
    <button
      type="button"
      className="brand-primary"
      onClick={copy}
      aria-label="Copy burgundy hex #4A1D1A"
    >
      <span className="brand-primary__hex" aria-hidden="true">
        #4A1D1A
      </span>
      <span className="brand-primary__label" aria-hidden="true">
        {copied ? 'Copied' : 'Burgundy · click to copy'}
      </span>
    </button>
  )
}

function ValueCopyRow({
  label,
  value,
  announce,
}: {
  label: string
  value: string
  announce: (message: string) => void
}) {
  const { copied, copy } = useCopy(value, label, announce)
  return (
    <button
      type="button"
      className="brand-value brand-value--copy group"
      onClick={copy}
      aria-label={`Copy ${label} ${value}`}
    >
      <span className="brand-value__label" aria-hidden="true">
        {label}
      </span>
      <span className="brand-value__text group-underline" aria-hidden="true">
        {copied ? 'Copied' : value}
      </span>
    </button>
  )
}

function PaletteSwatch({
  item,
  announce,
}: {
  item: (typeof PALETTE)[number]
  announce: (message: string) => void
}) {
  const { copied, copy } = useCopy(item.hex, item.name, announce)
  return (
    <button
      type="button"
      className="brand-palette__item"
      onClick={copy}
      aria-label={`Copy ${item.name} ${item.hex}. ${item.usage}`}
    >
      <span className="brand-palette__chip" style={{ background: item.hex }} aria-hidden="true" />
      <span className="brand-palette__body">
        <span className="brand-palette__name" aria-hidden="true">
          {item.name}
        </span>
        <span className="brand-palette__hex" aria-hidden="true">
          {copied ? 'Copied' : item.hex}
        </span>
        <span className="brand-palette__usage" aria-hidden="true">
          {item.usage}
        </span>
      </span>
    </button>
  )
}

function HexCopyButton({
  hex,
  name,
  announce,
}: {
  hex: string
  name: string
  announce: (message: string) => void
}) {
  const { copied, copy } = useCopy(hex, name, announce)
  return (
    <button
      type="button"
      className="brand-hex group"
      onClick={copy}
      aria-label={`Copy ${name} ${hex}`}
    >
      <span className="brand-hex__dot" style={{ background: hex }} aria-hidden="true" />
      <span className="brand-hex__value group-underline" aria-hidden="true">
        {copied ? 'Copied' : hex}
      </span>
    </button>
  )
}

function ClearSpaceDiagram({ form }: { form: (typeof CLEAR_SPACE_FORMS)[number] }) {
  const { ink, a, raw, label, inkNote, aNote } = form
  const pad = a * 0.45
  const boundary = {
    x: ink.x - a,
    y: ink.y - a,
    w: ink.w + 2 * a,
    h: ink.h + 2 * a,
  }
  const view = {
    x: boundary.x - pad,
    y: boundary.y - pad,
    w: boundary.w + 2 * pad,
    h: boundary.h + 2 * pad,
  }
  const r = a * 0.5
  const corners = [
    [ink.x - r, ink.y - r],
    [ink.x + ink.w + r, ink.y - r],
    [ink.x - r, ink.y + ink.h + r],
    [ink.x + ink.w + r, ink.y + ink.h + r],
  ] as const
  const labels = [
    { x: ink.x + ink.w / 2, y: ink.y - r },
    { x: ink.x + ink.w / 2, y: ink.y + ink.h + r },
    { x: ink.x - r, y: ink.y + ink.h / 2 },
    { x: ink.x + ink.w + r, y: ink.y + ink.h / 2 },
  ] as const
  const fontSize = Math.max(a * 0.28, 34)

  return (
    <svg
      className="brand-clear__svg brand-diagram"
      viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
      role="img"
      aria-label={`${label} clear space diagram. ${inkNote}. ${aNote}. Keep 1A clear on every side.`}
    >
      <g dangerouslySetInnerHTML={{ __html: raw }} />
      <rect
        className="brand-diagram__ink"
        x={ink.x}
        y={ink.y}
        width={ink.w}
        height={ink.h}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />
      <rect
        className="brand-diagram__boundary"
        x={boundary.x}
        y={boundary.y}
        width={boundary.w}
        height={boundary.h}
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray={`${a * 0.11} ${a * 0.08}`}
        vectorEffect="non-scaling-stroke"
        opacity={0.6}
      />
      {corners.map(([cx, cy], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeDasharray={`${a * 0.08} ${a * 0.06}`}
          vectorEffect="non-scaling-stroke"
          opacity={0.48}
        />
      ))}
      {labels.map((labelPos, index) => (
        <text
          key={index}
          x={labelPos.x}
          y={labelPos.y}
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          fontSize={fontSize}
          fontFamily="var(--font-mono), monospace"
          fontWeight={500}
          letterSpacing="0.04em"
        >
          1A
        </text>
      ))}
    </svg>
  )
}

function RawLogo({ raw, className = '' }: { raw: string; className?: string }) {
  return (
    <span
      className={`brand-art${className ? ` ${className}` : ''}`}
      dangerouslySetInnerHTML={{ __html: raw }}
    />
  )
}

const ART_RAW: Record<string, string> = {
  monogram: logoRaw,
  lockup: lockupRaw,
  wordmark: wordmarkRaw,
}

export default function BrandPage() {
  const [dark, setDark] = useBrandTheme()
  const [announcement, setAnnouncement] = useState('')
  const [active, setActive] = useState('')
  const [navOpen, setNavOpen] = useState(false)
  const [logoMode, setLogoMode] = useState<LogoAnimatedMode>('rest')
  const [logoPlay, setLogoPlay] = useState(0)
  const [logoDissect, setLogoDissect] = useState(false)
  const [logoForm, setLogoForm] = useState<'monogram' | 'lockup'>('monogram')

  useEffect(() => {
    document.title = 'LBA & Legal Boutique Advisers Brand'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute(
      'content',
      'Brand assets and guidelines for LBA and Legal Boutique Advisers: separate monogram, lockup and wordmark logo files, clear space, colour variants, misuse, palette and typography.'
    )
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0 }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const announce = (message: string) => setAnnouncement(message)

  const playLogo = (next: 'entrance' | 'bounce' | 'draw') => {
    setLogoDissect(false)
    setLogoMode(next)
    setLogoPlay((count) => count + 1)
    announce(`${logoForm === 'monogram' ? 'Monogram' : 'Lockup'} ${next} animation played`)
  }

  const toggleLogoDissect = () => {
    setLogoMode('rest')
    setLogoDissect((value) => !value)
    announce(
      logoDissect
        ? 'Logo reassembled'
        : `Logo dissected into its ${logoForm === 'monogram' ? 'L, B and A glyphs' : 'individual glyphs'}`
    )
  }

  return (
    <div className="brandpage">
      <aside className={`brand-side${navOpen ? ' brand-side--open' : ''}`} aria-label="Brand navigation">
        <div className="brand-side__head">
          <a className="brand-side__logo" href="/" aria-label="Legal Boutique Advisers home">
            <RawLogo raw={lockupRaw} />
          </a>
          <button
            type="button"
            className="brand-side__toggle"
            aria-expanded={navOpen}
            aria-controls="brand-nav"
            onClick={() => setNavOpen((value) => !value)}
          >
            {navOpen ? 'Close' : 'Contents'}
          </button>
        </div>

        <nav className="brand-side__nav" id="brand-nav" aria-label="Brand sections">
          {NAV_GROUPS.map((group) => (
            <div className="brand-side__group" key={group.label}>
              <p className="brand-side__label">{group.label}</p>
              <ul className="brand-side__list">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="brand-side__link"
                      aria-current={active === item.id ? 'location' : undefined}
                      onClick={() => {
                        setActive(item.id)
                        setNavOpen(false)
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="brand-side__foot">
          <a className="brand-side__back link-underline" href="/">
            Back to website
          </a>
          <button
            type="button"
            className="brand-side__theme group"
            onClick={() => setDark(!dark)}
            aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
          >
            <span className="brand-side__theme-dot" aria-hidden="true" />
            <span className="brand-side__theme-text group-underline">
              Theme: {dark ? 'Dark' : 'Light'}
            </span>
          </button>
        </div>
      </aside>

      <main className="brand-main" id="brand-main">
        <div className="brand-main__inner">
          <header className="brand-hero" id="top">
            <p className="brand-eyebrow">Brand assets &amp; guidelines · public edition</p>
            <h1 className="brand-hero__title">
              <span>LBA &amp; Legal Boutique</span> <span>Advisers Brand</span>
            </h1>
            <p className="brand-hero__intro">
              Two supplied logos, four approved colourways and the rules for using them. Every
              file is free to download, with no form.
            </p>
            <div className="brand-hero__actions">
              <a className="brand-btn brand-btn--primary" href="/brand-kit/lba-brand-kit.zip" download>
                Download brand kit
                <svg
                  className="brand-btn__icon"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 2v8m0 0 3-3m-3 3L5 7M3 12.5h10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a className="brand-btn brand-btn--outline" href="#logo">
                Logo files
              </a>
              <a className="brand-btn brand-btn--outline" href="#downloads">
                Asset table
              </a>
            </div>
            <p className="brand-hero__meta">
              1.2 MB zip · 25 files · SVG + PNG · transparent 2400 to 3000 px PNGs · burgundy,
              ink, warm white, rose metal
            </p>

            <div className="brand-hero__duo">
              <figure className="brand-hero__card">
                <div className="brand-hero__art brand-hero__art--mark">
                  <RawLogo raw={logoRaw} />
                </div>
                <figcaption className="brand-hero__caption">
                  <strong>LBA monogram</strong>
                  <span>Mark alone for avatars, favicons and square formats</span>
                </figcaption>
              </figure>
              <figure className="brand-hero__card">
                <div className="brand-hero__art brand-hero__art--lockup">
                  <RawLogo raw={lockupRaw} />
                </div>
                <figcaption className="brand-hero__caption">
                  <strong>Legal Boutique Advisers lockup</strong>
                  <span>The primary signature: monogram over the full name</span>
                </figcaption>
              </figure>
            </div>

            <div className="brand-notes">
              {NOTES.map((note) => (
                <div className="brand-note" key={note.title}>
                  <strong>{note.title}</strong>
                  <p>{note.body}</p>
                </div>
              ))}
            </div>
          </header>

          <section className="brand-section" id="logo">
            <header className="brand-section__head" data-reveal="rise">
              <p className="brand-eyebrow">Logo</p>
              <h2 className="brand-section__title">Two supplied logos, used as drawn</h2>
              <p className="brand-section__lead">
                The LBA monogram and the Legal Boutique Advisers lockup are separate supplied
                artworks. Use each file as it is; the wordmark below is cropped from the lockup
                for layouts that already carry the monogram.
              </p>
            </header>

            <div className="brand-logo-specimens" data-reveal="rise">
              {LOGO_FORMS.map((form, index) => (
                <article
                  className={`brand-logo-card${
                    form.key === 'wordmark' ? ' brand-logo-card--wide' : ''
                  }`}
                  key={form.key}
                >
                  <header className="brand-logo-card__head">
                    <p className="brand-logo-card__label">
                      {String(index + 1).padStart(2, '0')} · {form.short}
                    </p>
                    <h3 className="brand-logo-card__name">{form.label}</h3>
                  </header>
                  <div className={`brand-logo-card__stage brand-logo-card__stage--${form.key}`}>
                    <RawLogo raw={form.raw} />
                  </div>
                  <div className="brand-logo-card__body">
                    <p className="brand-logo-card__note">{form.note}</p>
                    <p className="brand-logo-card__links">
                      <a
                        className="link-underline"
                        href={`/brand-kit/${form.base}-burgundy.svg`}
                        download
                      >
                        SVG
                      </a>
                      <span aria-hidden="true">·</span>
                      <a
                        className="link-underline"
                        href={`/brand-kit/${form.base}-burgundy.png`}
                        download
                      >
                        PNG
                      </a>
                      <span aria-hidden="true">·</span>
                      <a
                        className="link-underline"
                        href="#downloads"
                      >
                        All colourways
                      </a>
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <p className="brand-master">
              Master artwork:{' '}
              <a className="link-underline" href="/brand-kit/lba-logo-master.svg" download>
                lba-logo-master.svg
              </a>
              <span aria-hidden="true">·</span>
              <a className="link-underline" href="/brand-kit/lba-brand-kit.zip" download>
                lba-brand-kit.zip
              </a>
            </p>
          </section>

          <section className="brand-section" id="logo-motion">
            <header className="brand-section__head" data-reveal="rise">
              <p className="brand-eyebrow">Logo animation</p>
              <h2 className="brand-section__title">The logos, letter by letter</h2>
              <p className="brand-section__lead">
                Both the LBA monogram and the full lockup are built from complete glyph outlines.
                Draw traces each outline in reading order, Entrance brings the glyphs in and
                Bounce moves them. Dissect spaces them apart to show the structure. The monogram
                is set in Cormorant Garamond; the wordmark follows The Seasons Light. Every
                animation is brief, eased and skipped under reduced motion.
              </p>
            </header>

            <div className="brand-logo-motion" data-reveal="rise">
              <div className="brand-logo-motion__form">
                <button
                  type="button"
                  className={`brand-btn brand-logo-motion__form-btn${
                    logoForm === 'monogram' ? ' brand-btn--primary' : ' brand-btn--outline'
                  }`}
                  aria-pressed={logoForm === 'monogram'}
                  onClick={() => {
                    setLogoForm('monogram')
                    setLogoMode('rest')
                    setLogoDissect(false)
                    announce('Monogram selected for the logo animation')
                  }}
                >
                  Monogram
                </button>
                <button
                  type="button"
                  className={`brand-btn brand-logo-motion__form-btn${
                    logoForm === 'lockup' ? ' brand-btn--primary' : ' brand-btn--outline'
                  }`}
                  aria-pressed={logoForm === 'lockup'}
                  onClick={() => {
                    setLogoForm('lockup')
                    setLogoMode('rest')
                    setLogoDissect(false)
                    announce('Full lockup selected for the logo animation')
                  }}
                >
                  Full lockup
                </button>
              </div>

              <div
                className={`brand-logo-motion__stage${
                  logoDissect ? ' brand-logo-motion__stage--dissect' : ''
                }${logoForm === 'lockup' ? ' brand-logo-motion__stage--lockup' : ''}`}
              >
                <LogoAnimated
                  className="brand-logo-motion__art"
                  mode={logoMode}
                  playKey={logoPlay}
                  dissect={logoDissect}
                  markOnly={logoForm === 'monogram'}
                />
              </div>

              <div className="brand-logo-motion__controls">
                <button
                  type="button"
                  className="brand-btn brand-btn--primary brand-logo-motion__btn"
                  onClick={() => playLogo('draw')}
                >
                  Draw
                </button>
                <button
                  type="button"
                  className="brand-btn brand-btn--outline brand-logo-motion__btn"
                  onClick={() => playLogo('entrance')}
                >
                  Entrance
                </button>
                <button
                  type="button"
                  className="brand-btn brand-btn--outline brand-logo-motion__btn"
                  onClick={() => playLogo('bounce')}
                >
                  Bounce
                </button>
                <button
                  type="button"
                  className="brand-btn brand-btn--outline brand-logo-motion__btn"
                  aria-pressed={logoDissect}
                  onClick={toggleLogoDissect}
                >
                  Dissect
                </button>
              </div>

              <p className="brand-logo-motion__legend">
                <span>
                  {logoForm === 'monogram'
                    ? 'Monogram: L · B · A'
                    : 'Full lockup: LBA monogram + LEGAL BOUTIQUE ADVISERS'}
                </span>
              </p>
            </div>

            <ul className="brand-rules brand-logo-motion__notes">
              <li>
                3 monogram glyphs (L, B, A) in Cormorant Garamond and 21 wordmark glyphs, each a
                full outline.
              </li>
              <li>
                Draw traces each outline in reading order, then settles the fill; Entrance rises
                in the same order and Bounce moves each glyph in turn.
              </li>
              <li>
                Dissect spaces the glyphs apart to show the structure; keep animations brief, play
                once, and skip them under reduced motion.
              </li>
              <li>
                Use Draw and Entrance as the approved logo motion. Avoid spin, glow, stretch and
                continuous loops.
              </li>
            </ul>
          </section>

          <section className="brand-section" id="clear-space">
            <header className="brand-section__head" data-reveal="rise">
              <p className="brand-eyebrow">Clear space</p>
              <h2 className="brand-section__title">One A of air, measured per form</h2>
              <p className="brand-section__lead">
                A is defined per form: the monogram uses the height of its own ink; the lockup and
                wordmark use the cap height of the wordmark. Keep 1A clear on every side, free of
                type, images, edges and other marks.
              </p>
            </header>

            <div className="brand-clear-grid" data-reveal="rise">
              {CLEAR_SPACE_FORMS.map((form) => (
                <figure
                  className={`brand-clear brand-clear--${form.key}`}
                  key={form.key}
                >
                  <div className="brand-clear__stage">
                    <ClearSpaceDiagram form={form} />
                  </div>
                  <figcaption className="brand-clear__caption">
                    <strong>{form.label}</strong>
                    {form.inkNote}. {form.aNote}. A = one clear-space unit; solid box = ink box;
                    dashed boundary = 1A clear band.
                  </figcaption>
                </figure>
              ))}
            </div>

            <ul className="brand-rules">
              {CLEAR_SPACE_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </section>

          <section className="brand-section" id="logo-color">
            <header className="brand-section__head" data-reveal="rise">
              <p className="brand-eyebrow">Colour variants</p>
              <h2 className="brand-section__title">Chosen by ground</h2>
              <p className="brand-section__lead">
                Both supplied logos and the wordmark in the four approved colourways. Each sample
                sits on its fixed ground, so the grounds do not follow the page theme.
              </p>
            </header>

            <div className="brand-colour-grid" data-reveal="rise">
              {LOGO_VARIANTS.map((variant) => (
                <article className="brand-variant" key={variant.key}>
                  <header className="brand-variant__head">
                    <div>
                      <h3 className="brand-variant__name">
                        {variant.name}
                        <span className="brand-variant__hex">{variant.hex}</span>
                      </h3>
                      <p className="brand-variant__note">{variant.note}</p>
                    </div>
                    <p className="brand-variant__meta">on {variant.groundName}</p>
                  </header>
                  <div className="brand-variant__stages">
                    {VARIANT_ORDER.map((form) => (
                      <figure
                        className={`brand-variant__item${
                          form.key === 'lockup' ? ' brand-variant__item--wide' : ''
                        }`}
                        key={form.key}
                      >
                        <div
                          className="brand-variant__stage"
                          style={{ background: variant.ground }}
                        >
                          <span
                            className={`brand-art brand-variant__art brand-variant__art--${form.key}`}
                            style={{ color: variant.hex }}
                            dangerouslySetInnerHTML={{ __html: form.raw }}
                          />
                        </div>
                        <figcaption className="brand-variant__caption">{form.short}</figcaption>
                      </figure>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <ul className="brand-rules brand-colour__rules">
              {COLOUR_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </section>

          <section className="brand-section" id="misuse">
            <header className="brand-section__head" data-reveal="rise">
              <p className="brand-eyebrow">Misuse</p>
              <h2 className="brand-section__title">What breaks the logos</h2>
              <p className="brand-section__lead">
                Real CSS renderings of the mistakes, covering both logos and the wordmark. If the
                artwork looks like one of these, it is wrong.
              </p>
            </header>

            <h3 className="brand-subhead">Do not</h3>
            <div className="brand-misuse-grid" data-reveal="rise">
              {MISUSE_DONTS.map((item) => (
                <div className="brand-misuse" key={item.key}>
                  <div className={`brand-misuse__stage brand-misuse__stage--${item.key}`}>
                    {item.art === 'text' ? (
                      <span className="brand-misuse__retype" aria-hidden="true">
                        LEGAL BOUTIQUE ADVISERS
                      </span>
                    ) : item.art === 'separate' ? (
                      <span className="brand-misuse__stack" aria-hidden="true">
                        <RawLogo raw={logoRaw} className="brand-misuse__stack-mark" />
                        <RawLogo raw={wordmarkRaw} className="brand-misuse__stack-word" />
                      </span>
                    ) : (
                      <RawLogo
                        raw={ART_RAW[item.art]}
                        className={`brand-misuse__art brand-misuse__art--${item.key} brand-misuse__art--${item.art}`}
                      />
                    )}
                  </div>
                  <p className="brand-misuse__caption">
                    <span className="brand-misuse__flag brand-misuse__flag--dont" aria-hidden="true">
                      ✕
                    </span>
                    {item.caption}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="brand-subhead">Do</h3>
            <div className="brand-misuse-grid brand-misuse-grid--do" data-reveal="rise">
              {MISUSE_DOS.map((item) => (
                <div className="brand-misuse brand-misuse--do" key={item.key}>
                  <div
                    className={`brand-misuse__stage brand-misuse__stage--do brand-misuse__stage--${item.key}`}
                    style={{ background: item.background, color: item.color }}
                  >
                    <RawLogo
                      raw={ART_RAW[item.art]}
                      className={`brand-misuse__art brand-misuse__art--${item.art}`}
                    />
                  </div>
                  <p className="brand-misuse__caption">
                    <span className="brand-misuse__flag brand-misuse__flag--do" aria-hidden="true">
                      ✓
                    </span>
                    {item.caption}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="brand-section" id="downloads">
            <header className="brand-section__head" data-reveal="rise">
              <p className="brand-eyebrow">Downloads</p>
              <h2 className="brand-section__title">Every file, one table</h2>
              <p className="brand-section__lead">
                Both supplied logos and the derived wordmark in all four colourways, SVG and PNG.
                The zip bundles every file; the legacy lba-logo-* paths continue to point to the
                monogram.
              </p>
            </header>

            <div className="brand-downloads" data-reveal="rise">
              <div className="brand-downloads__bar">
                <a
                  className="brand-btn brand-btn--primary"
                  href="/brand-kit/lba-brand-kit.zip"
                  download
                >
                  Download brand kit (.zip)
                </a>
                <p className="brand-downloads__meta">
                  1.2 MB · 25 files · PNGs are transparent, 2400 to 3000 px wide · SVG files use
                  currentColor
                </p>
              </div>
              <div className="brand-downloads__scroll">
                <table className="brand-files">
                  <thead>
                    <tr>
                      <th scope="col">Form</th>
                      <th scope="col">Colourway</th>
                      <th scope="col">Ground</th>
                      <th scope="col">SVG</th>
                      <th scope="col">PNG</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ASSET_ROWS.map((row) => (
                      <tr key={row.id}>
                        <th scope="row" className="brand-files__form">
                          {row.form}
                        </th>
                        <td>
                          <span
                            className="brand-files__swatch"
                            style={{ background: row.hex }}
                            aria-hidden="true"
                          />
                          {row.colour}
                        </td>
                        <td className="brand-files__ground">{row.groundName}</td>
                        <td>
                          <a
                            className="brand-files__link link-underline"
                            href={`/brand-kit/${row.base}-${row.variant}.svg`}
                            download
                          >
                            SVG
                          </a>
                        </td>
                        <td>
                          <a
                            className="brand-files__link link-underline"
                            href={`/brand-kit/${row.base}-${row.variant}.png`}
                            download
                          >
                            PNG
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="brand-master">
              Master monogram file:{' '}
              <a className="link-underline" href="/brand-kit/lba-logo-master.svg" download>
                lba-logo-master.svg
              </a>
              <span aria-hidden="true">·</span>
              <a className="link-underline" href="/brand-kit/lba-brand-kit.zip" download>
                lba-brand-kit.zip
              </a>
            </p>
          </section>

          <section className="brand-section" id="color">
            <header className="brand-section__head" data-reveal="rise">
              <p className="brand-eyebrow">Colour</p>
              <h2 className="brand-section__title">One colour, and a grey scale</h2>
              <p className="brand-section__lead">
                Burgundy is the only chromatic colour. Everything else is a warm neutral or a dark
                surface.
              </p>
            </header>

            <div className="brand-colour-primary" data-reveal="rise">
              <PrimarySwatch announce={announce} />
              <div className="brand-values">
                <ValueCopyRow label="HEX" value="#4A1D1A" announce={announce} />
                <ValueCopyRow label="RGB" value="74 / 29 / 26" announce={announce} />
                <div className="brand-value">
                  <span className="brand-value__label">Usage</span>
                  <span className="brand-value__text brand-value__text--usage">
                    Accent, links, buttons, dark grounds
                  </span>
                </div>
              </div>
            </div>

            <h3 className="brand-subhead">Supporting palette</h3>
            <div className="brand-palette" data-reveal="rise">
              {PALETTE.map((item) => (
                <PaletteSwatch item={item} key={item.hex} announce={announce} />
              ))}
            </div>

            <h3 className="brand-subhead">Theme tokens</h3>
            <p className="brand-tokens__lead">
              The page reads these tokens so light and dark stay consistent. Click a value to copy.
            </p>
            <div className="brand-tokens" data-reveal="rise">
              <div className="brand-tokens__head" aria-hidden="true">
                <span>Token</span>
                <span>Light</span>
                <span>Dark</span>
              </div>
              {TOKENS.map((token) => (
                <div className="brand-tokens__row" key={token.token}>
                  <span className="brand-tokens__name">{token.token}</span>
                  <HexCopyButton
                    hex={token.light}
                    name={`${token.label} light`}
                    announce={announce}
                  />
                  <HexCopyButton
                    hex={token.dark}
                    name={`${token.label} dark`}
                    announce={announce}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="brand-section" id="typography">
            <header className="brand-section__head" data-reveal="rise">
              <p className="brand-eyebrow">Typography</p>
              <h2 className="brand-section__title">Two typefaces, two jobs</h2>
              <p className="brand-section__lead">
                Mona Sans carries display and reading; Fira Mono handles labels, meta and buttons.
                Both are self-hosted.
              </p>
            </header>

            <div className="brand-specimens" data-reveal="rise">
              {SPECIMENS.map((specimen) => (
                <article className="brand-specimen" key={specimen.family}>
                  <div className="brand-specimen__head">
                    <h3 className="brand-specimen__family">{specimen.family}</h3>
                    <span className="brand-specimen__tag">{specimen.tag}</span>
                  </div>
                  <p className="brand-specimen__weights">Weights: {specimen.weights}</p>
                  <p className={`brand-specimen__art ${specimen.artClass}`}>{specimen.art}</p>
                  <p className="brand-specimen__use">
                    <strong>Use for:</strong> {specimen.use}
                  </p>
                  <p className="brand-specimen__file">{specimen.file}</p>
                </article>
              ))}
            </div>

            <div className="brand-type" data-reveal="rise">
              <h3 className="brand-subhead">Type scale</h3>
              <ul className="brand-type__list">
                {TYPE_SCALE.map((row) => (
                  <li className="brand-type__row" key={row.name}>
                    <div className="brand-type__meta">
                      <span className="brand-type__name">{row.name}</span>
                      <span className="brand-type__spec">{row.spec}</span>
                    </div>
                    <p className={`brand-type__sample ${row.className}`}>{row.sample}</p>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="brand-rules brand-type__notes">
              {TYPOGRAPHY_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>

          <section className="brand-section" id="motion">
            <header className="brand-section__head" data-reveal="rise">
              <p className="brand-eyebrow">Motion</p>
              <h2 className="brand-section__title">Movement with restraint</h2>
              <p className="brand-section__lead">
                Motion supports reading; it never delays it. Every move is short, eased and
                skippable.
              </p>
            </header>

            <div className="brand-motion-grid" data-reveal="rise">
              <article className="brand-motion">
                <p className="brand-motion__label">Dynamic underline</p>
                <div className="brand-motion__stage">
                  <a className="brand-motion__underlink link-underline" href="#typography">
                    Read the type rules
                  </a>
                </div>
                <p className="brand-motion__note">
                  Text links and text buttons draw a burgundy underline on hover and focus.
                </p>
              </article>

              <article className="brand-motion">
                <p className="brand-motion__label">Reveal</p>
                <div
                  className="brand-motion__stage brand-motion__stage--reveal"
                  aria-hidden="true"
                >
                  <span className="brand-motion__reveal">Content rises and fades in</span>
                </div>
                <p className="brand-motion__note">
                  Sections enter with a short rise and fade, once, on scroll.
                </p>
              </article>

              <article className="brand-motion">
                <p className="brand-motion__label">Marquee</p>
                <div
                  className="brand-motion__stage brand-motion__stage--marquee"
                  aria-hidden="true"
                >
                  <div className="brand-motion__marquee">
                    <div className="brand-motion__track">
                      {['a', 'b'].map((key) => (
                        <span className="brand-motion__strip" key={key}>
                          Burgundy · Ink · Warm white · Rose metal ·
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="brand-motion__note">
                  A slow marquee for the situations strip, paused when reduced motion is
                  requested.
                </p>
              </article>
            </div>
          </section>

          <footer className="brand-footer">
            <div className="brand-footer__left">
              <p className="brand-footer__line">
                Brand assets &amp; guidelines · public edition · v1.0
              </p>
              <p className="brand-footer__contact">
                <a className="link-underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                <span aria-hidden="true">·</span>
                <a className="link-underline" href={contact.phoneHref}>
                  {contact.phone}
                </a>
              </p>
              <p className="brand-footer__back">
                <a className="link-underline" href="/">
                  Back to website
                </a>
              </p>
            </div>
            <p className="brand-footer__note">
              The Legal Boutique Advisers name and logos are trademarks. Use the supplied files as
              shown, and ask before co-branding.
            </p>
          </footer>
        </div>
      </main>

      <p className="brand-sr" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  )
}

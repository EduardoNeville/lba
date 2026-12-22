// Analytics guard: only the live site may report, everything else stays silent.
// Run: node --experimental-strip-types scripts/test-analytics.ts
// (Loaded through Vite, like the other checks, because the app imports without extensions.)

import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { isLiveHost, parseConsent } = (await server.ssrLoadModule('/src/lib/analytics.ts')) as {
  isLiveHost: (host: string) => boolean
  parseConsent: (value: string | null) => string | null
}

let passed = 0
const failures: string[] = []

function check(host: string, expected: boolean) {
  const actual = isLiveHost(host)
  if (actual === expected) passed++
  else failures.push(`${host}: expected ${expected}, got ${actual}`)
}

// The real site, on every domain it is attached to.
check('legalboutiqueadvisers.com', true)
check('www.legalboutiqueadvisers.com', true)
check('es.legalboutiqueadvisers.com', true)
check('mariselacastro.com', true)
check('legal-boutique-advisers-bf25a.web.app', true)

// Local, dev and preview builds must not land in the production property.
check('localhost', false)
check('127.0.0.1', false)
check('lba-dev.web.app', false)
check('legal-boutique-advisers-bf25a--pr42-abc123.web.app', false)
check('notlegalboutiqueadvisers.com', false)

// A missing or tampered banner choice must never be read as consent.
for (const [value, expected] of [
  [null, null],
  ['granted', 'granted'],
  ['denied', 'denied'],
  ['true', null],
  ['', null],
] as const) {
  const actual = parseConsent(value)
  if (actual === expected) passed++
  else failures.push(`consent ${JSON.stringify(value)}: expected ${expected}, got ${actual}`)
}

console.log(`\n${passed} passed, ${failures.length} failed\n`)
for (const failure of failures) console.log(`✗ ${failure}\n`)
await server.close()
process.exit(failures.length > 0 ? 1 : 0)

import { initScroll } from './scroll'
import { initReveal, revealAll } from './reveal'
import { initParallax } from './parallax'
import { initTap } from './tap'

let booted = false

function settleHeaderAndHero() {
  const root = document.documentElement
  root.classList.add('settled')
  const hero = document.querySelector<HTMLElement>('.hero')
  const header = document.querySelector<HTMLElement>('.header')
  const markReady = () => {
    hero?.classList.add('entered')
    header?.classList.add('entered')
    root.classList.add('entered')
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    markReady()
    return
  }
  const heroImg = hero?.querySelector<HTMLImageElement>('.hero__bg img')
  const imageReady = heroImg
    ? heroImg.complete
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          heroImg.addEventListener('load', () => resolve(), { once: true })
          heroImg.addEventListener('error', () => resolve(), { once: true })
          window.setTimeout(resolve, 1200)
        })
    : Promise.resolve()
  const fontsReady = document.fonts?.ready ?? Promise.resolve()
  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, 1400))
  Promise.race([Promise.all([imageReady, fontsReady]).then(() => undefined), timeout]).then(() => {
    requestAnimationFrame(markReady)
  })
}

export function bootMotion() {
  if (booted || typeof window === 'undefined') return
  booted = true
  const root = document.documentElement
  window.__tsAlive = true
  window.__lbaAlive = true
  initScroll()
  initReveal()
  initParallax()
  initTap()
  if (root.classList.contains('no-entrance')) {
    root.classList.add('settled', 'entered')
    revealAll()
  } else {
    settleHeaderAndHero()
  }
}

export function resetMotion() {
  booted = false
}

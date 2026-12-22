import Lenis from 'lenis'

let lenis: Lenis | null = null
let raf = 0
let locks = 0
const listeners = new Set<() => void>()
let listening = false

function reducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

function notify() {
  for (const cb of listeners) cb()
}

function onNativeScroll() {
  notify()
}

export function initScroll() {
  if (lenis || typeof window === 'undefined' || reducedMotion()) return lenis
  lenis = new Lenis({
    lerp: 0.115,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  })
  lenis.on('scroll', notify)
  const loop = (time: number) => {
    lenis?.raf(time)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return lenis
}

export function onScroll(callback: () => void) {
  listeners.add(callback)
  if (!listening && typeof window !== 'undefined') {
    listening = true
    window.addEventListener('scroll', onNativeScroll, { passive: true })
    window.addEventListener('resize', onNativeScroll, { passive: true })
  }
  return () => {
    listeners.delete(callback)
    if (listeners.size === 0 && listening) {
      listening = false
      window.removeEventListener('scroll', onNativeScroll)
      window.removeEventListener('resize', onNativeScroll)
    }
  }
}

export function scrollToElement(el: HTMLElement) {
  if (reducedMotion()) {
    el.scrollIntoView({ block: 'start' })
    return
  }
  if (lenis) lenis.scrollTo(el, { offset: -12, duration: 1.1 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}

export function lockScroll() {
  locks += 1
  if (locks !== 1) return
  const width = window.innerWidth - document.documentElement.clientWidth
  document.documentElement.style.setProperty('--scrollbar', `${Math.max(0, width)}px`)
  document.documentElement.classList.add('locked')
  lenis?.stop()
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1)
  if (locks !== 0) return
  document.documentElement.classList.remove('locked')
  document.documentElement.style.removeProperty('--scrollbar')
  lenis?.start()
}

export function destroyScroll() {
  cancelAnimationFrame(raf)
  lenis?.destroy()
  lenis = null
}

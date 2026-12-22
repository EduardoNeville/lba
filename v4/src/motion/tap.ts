export const SCROLL_SETTLE_MS = 160
let lastScroll = 0
let settle = 0

function onPointerDown(event: PointerEvent) {
  const target = event.target instanceof Element ? event.target.closest('a, button, [data-arrow]') : null
  if (!(target instanceof HTMLElement)) return
  target.classList.add('tapped')
  window.setTimeout(() => target.classList.remove('tapped'), 180)
}

function onScroll() {
  const y = window.scrollY || 0
  const root = document.documentElement
  if (Math.abs(y - lastScroll) > 2) {
    lastScroll = y
    root.classList.add('scrolling')
    window.clearTimeout(settle)
    settle = window.setTimeout(() => root.classList.remove('scrolling'), SCROLL_SETTLE_MS)
  }
}

export function initTap() {
  if (typeof window === 'undefined') return
  document.addEventListener('pointerdown', onPointerDown, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function stopTap() {
  document.removeEventListener('pointerdown', onPointerDown)
  window.removeEventListener('scroll', onScroll)
  window.clearTimeout(settle)
}

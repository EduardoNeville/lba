let frame = 0
let running = false
const PARALLAX_FACTOR = 5.2

function update() {
  frame = 0
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const vh = window.innerHeight || 1
  const nodes = document.querySelectorAll<HTMLElement>('[data-parallax]')
  for (const el of nodes) {
    const rect = el.getBoundingClientRect()
    if (rect.bottom < -120 || rect.top > vh + 120) continue
    const progress = (rect.top + rect.height / 2 - vh / 2) / vh
    const shift = Math.max(-1.8, Math.min(1.8, progress * -PARALLAX_FACTOR))
    el.style.translate = `0 ${shift.toFixed(2)}%`
  }
}

function schedule() {
  if (frame) return
  frame = requestAnimationFrame(update)
}

export function initParallax() {
  if (running || typeof window === 'undefined') return
  running = true
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) schedule()
        }
      },
      { rootMargin: '15% 0px' }
    )
    document.querySelectorAll('[data-parallax]').forEach((el) => io.observe(el))
  }
  const mutation = new MutationObserver(() => {
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      if (!el.hasAttribute('data-parallax-watched')) {
        el.setAttribute('data-parallax-watched', '')
        schedule()
      }
    })
  })
  mutation.observe(document.body, { childList: true, subtree: true })
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
  window.addEventListener('load', schedule, { once: true })
  schedule()
}

export function stopParallax() {
  running = false
  if (frame) cancelAnimationFrame(frame)
  frame = 0
}

// Exposed for tests and manual polish checks.
export const parallaxRate = PARALLAX_FACTOR

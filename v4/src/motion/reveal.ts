let observer: IntersectionObserver | null = null
let mutation: MutationObserver | null = null

function revealLeaf(el: Element) {
  if (!(el instanceof HTMLElement)) return
  if (el.dataset.reveal === 'photo') {
    el.classList.add('seen')
    return
  }
  el.classList.add('seen')
}

function observe(root: ParentNode = document) {
  if (!observer) {
    if (!('IntersectionObserver' in window)) {
      revealAll()
      return
    }
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          revealLeaf(entry.target)
          observer?.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -9% 0px', threshold: 0.01 }
    )
  }
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.classList.contains('seen')) return
    const parent = el.closest<HTMLElement>('[data-stagger]')
    if (parent) {
      const items = [...parent.querySelectorAll<HTMLElement>('[data-reveal]')]
      el.style.setProperty('--i', String(Math.max(0, items.indexOf(el))))
    }
    observer?.observe(el)
  })
}

export function revealAll() {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    el.classList.add('seen')
    el.style.visibility = 'visible'
    el.style.opacity = '1'
  })
}

export function initReveal() {
  if (typeof window === 'undefined') return
  if (!('IntersectionObserver' in window)) {
    revealAll()
    return
  }
  observe(document)
  // Full-page captures and readers who scroll slowly never hit a permanently hidden section.
  window.setTimeout(() => {
    document.querySelectorAll<HTMLElement>('[data-reveal]:not(.seen)').forEach((el) => {
      el.classList.add('seen')
    })
  }, 1500)
  mutation = new MutationObserver((records) => {
    for (const record of records) {
      record.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) {
          if (node.matches('[data-reveal]')) revealLeaf(node)
          observe(node)
        }
      })
    }
  })
  mutation.observe(document.body, { childList: true, subtree: true })
}

export function revealAtBottom() {
  if (!('IntersectionObserver' in window)) return
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.querySelectorAll<HTMLElement>('[data-reveal]:not(.seen)').forEach((el) => {
          el.classList.add('seen')
          io.unobserve(el)
        })
      }
    },
    { rootMargin: '0px 0px -2% 0px', threshold: 0 }
  )
  document.querySelectorAll<HTMLElement>('[data-reveal-group], section').forEach((el) => io.observe(el))
}

export function stopReveal() {
  observer?.disconnect()
  observer = null
  mutation?.disconnect()
  mutation = null
}

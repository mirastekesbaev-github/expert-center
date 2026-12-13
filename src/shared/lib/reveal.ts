import type { CSSProperties } from 'react'

// Scroll-reveal: any element with `data-reveal` fades and slides in the
// first time it enters the viewport. `data-reveal="left"|"right"|"zoom"`
// picks the direction, `style={{ '--reveal-delay': '120ms' }}` staggers.
//
// Content stays visible without JavaScript or with reduced motion: the
// hidden start state applies only under html.reveal-ready.

const SELECTOR = '[data-reveal]:not(.is-revealed)'

export function initReveal(root: HTMLElement = document.documentElement): () => void {
  if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )

  const watch = (scope: ParentNode) => {
    if (scope instanceof Element && scope.matches(SELECTOR)) observer.observe(scope)
    scope.querySelectorAll(SELECTOR).forEach((element) => observer.observe(element))
  }

  // React may add elements later (form states, carousel): watch for them too.
  const mutations = new MutationObserver((records) => {
    for (const record of records) record.addedNodes.forEach((node) => node instanceof Element && watch(node))
  })

  watch(root)
  mutations.observe(root, { childList: true, subtree: true })
  root.classList.add('reveal-ready')

  return () => {
    observer.disconnect()
    mutations.disconnect()
    root.classList.remove('reveal-ready')
  }
}

/** Inline style for a staggered item: `{...revealDelay(index)}`. */
export function revealDelay(index: number, step = 90) {
  return { style: { '--reveal-delay': `${index * step}ms` } as CSSProperties }
}

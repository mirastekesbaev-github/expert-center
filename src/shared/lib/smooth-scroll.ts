import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

let lenis: Lenis | null = null

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Starts inertial page scrolling (also for #anchor links). Call once from the app. */
export function initSmoothScroll(): Lenis | null {
  if (lenis || reducedMotion()) return lenis
  const instance = new Lenis({ lerp: 0.09, autoRaf: true, allowNestedScroll: true })
  // The page grows after React renders, fonts swap in and images load.
  window.addEventListener('load', () => instance.resize(), { once: true })
  void document.fonts?.ready.then(() => instance.resize())
  document.addEventListener('click', onAnchorClick)
  lenis = instance
  return lenis
}

function onAnchorClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
  const id = link?.getAttribute('href')?.slice(1)
  const target = id ? document.getElementById(id) : null
  if (!target) return
  event.preventDefault()
  scrollToElement(target)
  history.replaceState(null, '', `#${id}`)
}

/**
 * How far past the element's top edge to scroll, so its content (inside the
 * top padding) starts --anchor-gap below the top of the screen.
 */
export function anchorOffset(element: HTMLElement): number {
  const root = getComputedStyle(document.documentElement)
  // Below the sticky header, where there is one.
  const gap = (parseFloat(root.getPropertyValue('--anchor-gap')) || 0) + (parseFloat(root.getPropertyValue('--header-space')) || 0)
  const padding = parseFloat(getComputedStyle(element).paddingTop) || 0
  return padding - gap
}

/**
 * Scrolls so the element's content starts --anchor-gap below the top of the screen:
 * smoothly with Lenis, natively without it (tests, reduced motion).
 */
export function scrollToElement(element: HTMLElement) {
  if (!lenis) {
    const top = element.getBoundingClientRect().top + window.scrollY + anchorOffset(element)
    window.scrollTo({ top, behavior: reducedMotion() ? 'auto' : 'smooth' })
    return
  }
  const instance = lenis
  // Next frame: React has rendered (e.g. the mobile menu closed) first.
  requestAnimationFrame(() => {
    instance.resize()
    instance.scrollTo(element, {
      offset: anchorOffset(element),
      force: true,
      // Content above may have changed height during the animation
      // (a font or an image arrived): settle on the real position.
      onComplete: () => {
        const offset = anchorOffset(element)
        if (Math.abs(element.getBoundingClientRect().top + offset) <= 1) return
        instance.resize()
        instance.scrollTo(element, { offset, force: true, duration: 0.5 })
      },
    })
  })
}

/** Freezes page scrolling while an overlay (the mobile menu) is open. */
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.body.style.overflow = locked ? 'hidden' : ''
}

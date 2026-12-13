import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

let lenis: Lenis | null = null

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Starts inertial page scrolling (also for #anchor links). Call once from the app. */
export function initSmoothScroll(): Lenis | null {
  if (lenis || reducedMotion()) return lenis
  const instance = new Lenis({ lerp: 0.09, autoRaf: true, anchors: { offset: -24 }, allowNestedScroll: true })
  // The page grows after React renders and images load: re-measure then.
  window.addEventListener('load', () => instance.resize(), { once: true })
  lenis = instance
  return lenis
}

/** Scrolls to an element: smoothly with Lenis, natively without it (tests, reduced motion). */
export function scrollToElement(element: HTMLElement) {
  // Next frame: React has rendered and focused the target first.
  if (lenis) {
    const instance = lenis
    requestAnimationFrame(() => {
      // Lenis clamps to the page height it measured; images may have grown it since.
      instance.resize()
      instance.scrollTo(element, { offset: -24, force: true })
    })
  }
  else element.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })
}

/** Freezes page scrolling while an overlay (the mobile menu) is open. */
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.body.style.overflow = locked ? 'hidden' : ''
}

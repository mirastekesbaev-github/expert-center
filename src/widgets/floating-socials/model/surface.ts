/** What a floating button sits over: the dark hero photo or a light section. */
export type Surface = 'dark' | 'light'

/**
 * A button is over the hero while the hero still covers the button's centre;
 * everything below the hero is light.
 */
export function surfaceAt(button: Pick<DOMRect, 'top' | 'height'>, hero: Pick<DOMRect, 'top' | 'bottom'> | null): Surface {
  if (!hero) return 'light'
  const centre = button.top + button.height / 2
  return centre > hero.top && centre < hero.bottom ? 'dark' : 'light'
}

/**
 * Keeps `data-surface` on every button in sync while the page scrolls or
 * resizes. Attributes are set directly, so scrolling never re-renders React.
 */
export function trackSurfaces(buttons: HTMLElement[], hero: HTMLElement | null): () => void {
  let frame = 0
  const update = () => {
    frame = 0
    const heroBox = hero?.getBoundingClientRect() ?? null
    for (const button of buttons) button.dataset.surface = surfaceAt(button.getBoundingClientRect(), heroBox)
  }
  const schedule = () => {
    frame ||= requestAnimationFrame(update)
  }
  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
  }
}

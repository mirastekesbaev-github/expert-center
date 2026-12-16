/**
 * Smooth sliding for the reviews carousel. The list itself just rotates
 * (React re-renders the cards in a new order); these helpers make that
 * look like the row moving one card to the left (`direction` 1) or to the
 * right (-1):
 *   1. before the update, a copy of the card that is about to disappear
 *      slides out, shrinks slightly and fades away;
 *   2. after it, every visible card starts one step back where it was and
 *      glides into its new place, while the new card grows and fades in.
 */

const DURATION = 820
const EASING = 'cubic-bezier(0.3, 0.7, 0.3, 1)'
const EDGE_SCALE = 0.94

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

function visibleCards(list: HTMLElement): HTMLElement[] {
  return [...list.children].filter((card): card is HTMLElement => card instanceof HTMLElement && card.getClientRects().length > 0)
}

/** Distance between neighbouring cards: one card plus the gap. */
function stepOf(list: HTMLElement, cards: HTMLElement[]): number {
  if (cards.length > 1) return cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left
  return cards[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(list).columnGap) || 0)
}

/** Call right before the cards are rotated. */
export function slideOut(list: HTMLElement | null, direction: number) {
  if (!list?.parentElement || !direction || reducedMotion()) return
  const cards = visibleCards(list)
  if (!cards.length || typeof cards[0].animate !== 'function') return
  // A quick second click: jump the running slide to its end first.
  for (const card of cards) for (const animation of card.getAnimations()) animation.finish()

  const leaving = direction > 0 ? cards[0] : cards[cards.length - 1]
  const host = list.parentElement
  const box = leaving.getBoundingClientRect()
  const hostBox = host.getBoundingClientRect()
  const ghost = leaving.cloneNode(true) as HTMLElement
  ghost.setAttribute('aria-hidden', 'true')
  ghost.removeAttribute('data-position')
  ghost.classList.add('review--leaving')
  Object.assign(ghost.style, {
    position: 'absolute',
    left: `${box.left - hostBox.left}px`,
    top: `${box.top - hostBox.top}px`,
    width: `${box.width}px`,
    height: `${box.height}px`,
    margin: '0',
    pointerEvents: 'none',
  })
  host.append(ghost)
  ghost
    .animate(
      [
        { transform: 'translateX(0) scale(1)', opacity: 1 },
        { transform: `translateX(${-direction * stepOf(list, cards)}px) scale(${EDGE_SCALE})`, opacity: 0 },
      ],
      { duration: DURATION, easing: EASING },
    )
    .finished.catch(() => {})
    .finally(() => ghost.remove())
}

/** Call right after the cards are rotated (in a layout effect). */
export function slideIn(list: HTMLElement | null, direction: number) {
  if (!list || !direction || reducedMotion()) return
  const cards = visibleCards(list)
  if (!cards.length || typeof cards[0].animate !== 'function') return
  const offset = direction * stepOf(list, cards)
  const entering = direction > 0 ? cards[cards.length - 1] : cards[0]
  for (const card of cards) {
    const from = card === entering
      ? { transform: `translateX(${offset}px) scale(${EDGE_SCALE})`, opacity: 0 }
      : { transform: `translateX(${offset}px)` }
    const to = card === entering
      ? { transform: 'translateX(0) scale(1)', opacity: 1 }
      : { transform: 'none' }
    card.animate([from, to], { duration: DURATION, easing: EASING })
  }
}

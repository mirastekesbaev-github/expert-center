import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { initReveal, revealDelay } from './reveal'

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void

let callback: Callback
const observed = new Set<Element>()

beforeEach(() => {
  observed.clear()
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: Callback) {
        callback = cb
      }
      observe = (el: Element) => observed.add(el)
      unobserve = (el: Element) => observed.delete(el)
      disconnect = () => observed.clear()
    },
  )
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query }))
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('initReveal', () => {
  it('reveals elements once they enter the viewport', () => {
    document.body.innerHTML = '<p data-reveal id="a"></p><p id="b"></p>'
    const stop = initReveal(document.body)
    const a = document.getElementById('a')!
    expect(document.body).toHaveClass('reveal-ready')
    expect([...observed]).toEqual([a])

    callback([{ target: a, isIntersecting: false }])
    expect(a).not.toHaveClass('is-revealed')
    callback([{ target: a, isIntersecting: true }])
    expect(a).toHaveClass('is-revealed')
    expect(observed.size).toBe(0)

    stop()
    expect(document.body).not.toHaveClass('reveal-ready')
  })

  it('watches elements added later', async () => {
    const stop = initReveal(document.body)
    const late = document.createElement('div')
    late.dataset.reveal = ''
    document.body.append(late)
    await Promise.resolve()
    expect(observed.has(late)).toBe(true)
    stop()
  })

  it('does nothing with reduced motion, so content stays visible', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: true, media: query }))
    document.body.innerHTML = '<p data-reveal></p>'
    initReveal(document.body)
    expect(document.body).not.toHaveClass('reveal-ready')
    expect(observed.size).toBe(0)
  })
})

describe('revealDelay', () => {
  it('staggers items', () => {
    expect(revealDelay(2)).toEqual({ style: { '--reveal-delay': '180ms' } })
    expect(revealDelay(3, 50)).toEqual({ style: { '--reveal-delay': '150ms' } })
  })
})

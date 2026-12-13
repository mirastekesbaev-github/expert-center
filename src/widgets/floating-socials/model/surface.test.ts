import { afterEach, describe, expect, it, vi } from 'vitest'
import { surfaceAt, trackSurfaces } from './surface'

const button = (top: number) => ({ top, height: 58 })

describe('surfaceAt', () => {
  it('is dark over the hero and light below it', () => {
    const hero = { top: -300, bottom: 600 }
    expect(surfaceAt(button(500), hero)).toBe('dark') // centre 529
    expect(surfaceAt(button(580), hero)).toBe('light') // centre 609
  })

  it('switches exactly when the hero edge passes the button centre', () => {
    expect(surfaceAt(button(100), { top: -800, bottom: 130 })).toBe('dark')
    expect(surfaceAt(button(100), { top: -800, bottom: 128 })).toBe('light')
  })

  it('is light when there is no hero', () => {
    expect(surfaceAt(button(100), null)).toBe('light')
  })
})

describe('trackSurfaces', () => {
  afterEach(() => vi.restoreAllMocks())

  it('marks buttons on start and after scrolling', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0)
      return 1
    })
    let heroBottom = 900
    const hero = document.createElement('section')
    hero.getBoundingClientRect = () => ({ top: 0, bottom: heroBottom }) as DOMRect
    const link = document.createElement('a')
    link.getBoundingClientRect = () => ({ top: 700, height: 58 }) as DOMRect

    const stop = trackSurfaces([link], hero)
    expect(link.dataset.surface).toBe('dark')

    heroBottom = 200
    window.dispatchEvent(new Event('scroll'))
    expect(link.dataset.surface).toBe('light')
    stop()
  })
})

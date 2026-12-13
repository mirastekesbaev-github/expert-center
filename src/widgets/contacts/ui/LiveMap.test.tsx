import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LiveMap } from './LiveMap'

// A stand-in for the 2GIS MapGL global that records what the map was asked to do.
function fakeMapGL() {
  const calls = { options: [] as unknown[], markers: [] as unknown[], zoom: [] as unknown[], destroyed: 0 }
  let idle: (() => void) | undefined
  class FakeMap {
    constructor(_container: HTMLElement, options: unknown) {
      calls.options.push(options)
    }
    setZoom(...args: unknown[]) {
      calls.zoom.push(args)
    }
    on(_event: string, listener: () => void) {
      idle = listener
    }
    off() {
      idle = undefined
    }
    destroy() {
      calls.destroyed++
    }
  }
  class FakeMarker {
    constructor(_map: unknown, options: unknown) {
      calls.markers.push(options)
    }
    destroy() {}
  }
  window.mapgl = { Map: FakeMap, HtmlMarker: FakeMarker } as never
  return { calls, fireIdle: () => act(() => idle?.()) }
}

let intersect: (visible: boolean) => void = () => {}

beforeEach(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(private callback: IntersectionObserverCallback) {
        intersect = (visible) => act(() => this.callback([{ isIntersecting: visible } as IntersectionObserverEntry], this as never))
      }
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
  delete window.mapgl
})

describe('LiveMap', () => {
  it('creates the map only when the section comes near the screen', async () => {
    const { calls, fireIdle } = fakeMapGL()
    const { container } = render(<LiveMap apiKey="test-key" center={[76.9, 43.2]} />)
    const live = container.querySelector('.map__live')!
    expect(calls.options).toHaveLength(0)

    await intersect(true)
    expect(calls.options).toEqual([
      expect.objectContaining({ key: 'test-key', center: [76.9, 43.2], zoom: 13, disableZoomOnScroll: true }),
    ])
    expect(calls.markers).toEqual([expect.objectContaining({ coordinates: [76.9, 43.2] })])
    expect(live).not.toHaveClass('is-ready')

    // first frame drawn: the map fades in and zooms smoothly to the pin
    await fireIdle()
    expect(live).toHaveClass('is-ready')
    expect(calls.zoom).toEqual([[16.5, { duration: 1800, easing: 'easeInOutCubic' }]])
  })

  it('passes a custom 2GIS style and destroys the map on unmount', async () => {
    const { calls } = fakeMapGL()
    const { unmount } = render(<LiveMap apiKey="k" center={[1, 2]} styleId="beige" />)
    await intersect(true)
    expect(calls.options[0]).toEqual(expect.objectContaining({ style: 'beige' }))
    unmount()
    expect(calls.destroyed).toBe(1)
  })
})

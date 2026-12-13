/**
 * The 2GIS MapGL JS API, loaded from 2GIS's own server on demand.
 * Only the parts the contacts map uses are typed here.
 * Docs: https://docs.2gis.com/en/mapgl/start/first-steps
 */

export type LngLat = readonly [number, number]

type Easing = 'easeInOutCubic' | 'easeOutCubic' | 'linear'

export interface MapGLMap {
  setZoom(zoom: number, options?: { duration?: number; easing?: Easing; animate?: boolean }): void
  on(event: 'idle', listener: () => void): void
  off(event: 'idle', listener: () => void): void
  destroy(): void
}

export interface MapGL {
  Map: new (
    container: HTMLElement,
    options: {
      key: string
      center: LngLat
      zoom: number
      lang?: string
      style?: string
      disableZoomOnScroll?: boolean
      zoomControl?: boolean | string
      copyright?: string
    },
  ) => MapGLMap
  HtmlMarker: new (map: MapGLMap, options: { coordinates: LngLat; html: HTMLElement; anchor?: [number, number]; zIndex?: number }) => { destroy(): void }
}

declare global {
  interface Window {
    mapgl?: MapGL
  }
}

export const MAPGL_URL = 'https://mapgl.2gis.com/api/js/v1'

let loading: Promise<MapGL> | undefined

/** Adds the 2GIS script once; every caller gets the same `mapgl`. */
export function loadMapGL(): Promise<MapGL> {
  if (window.mapgl) return Promise.resolve(window.mapgl)
  loading ??= new Promise<MapGL>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = MAPGL_URL
    script.async = true
    script.onload = () => (window.mapgl ? resolve(window.mapgl) : reject(new Error('2GIS MapGL did not load')))
    script.onerror = () => {
      loading = undefined
      script.remove()
      reject(new Error('2GIS MapGL did not load'))
    }
    document.head.append(script)
  })
  return loading
}

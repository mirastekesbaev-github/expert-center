import { useEffect, useRef, useState } from 'react'
import { loadMapGL, type LngLat } from '../lib/load-mapgl'

type Props = {
  apiKey: string
  center: LngLat
  /** A style made in the 2GIS style editor (styles.2gis.com), if any. */
  styleId?: string
}

const START_ZOOM = 13
const ZOOM = 16.5

/**
 * The live 2GIS map. It loads only when the contacts section comes near the
 * screen, stays invisible until the first tiles are drawn (the static scheme
 * underneath shows meanwhile), then fades in and smoothly zooms to the pin.
 * If 2GIS can't be reached, the scheme simply stays.
 */
export function LiveMap({ apiKey, center, styleId }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let cancelled = false
    let destroy = () => {}

    const start = async () => {
      const mapgl = await loadMapGL()
      if (cancelled) return
      const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
      const map = new mapgl.Map(container, {
        key: apiKey,
        center,
        zoom: still ? ZOOM : START_ZOOM,
        lang: 'ru',
        ...(styleId && { style: styleId }),
        // The page scrolls with the wheel; zoom with the buttons or a pinch.
        disableZoomOnScroll: true,
        zoomControl: 'centerRight',
        copyright: 'bottomRight',
      })
      const pin = document.createElement('span')
      pin.className = 'map__pin map__pin--live'
      const marker = new mapgl.HtmlMarker(map, { coordinates: center, html: pin, anchor: [17, 17], zIndex: 1 })

      const onFirstFrame = () => {
        map.off('idle', onFirstFrame)
        setReady(true)
        if (!still) map.setZoom(ZOOM, { duration: 1800, easing: 'easeInOutCubic' })
      }
      map.on('idle', onFirstFrame)
      destroy = () => {
        marker.destroy()
        map.destroy()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        start().catch(() => {})
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(container)
    return () => {
      cancelled = true
      observer.disconnect()
      destroy()
    }
  }, [apiKey, center, styleId])

  return <div ref={containerRef} className={`map__live${ready ? ' is-ready' : ''}`} />
}

import type { CSSProperties } from 'react'
import type { Brand } from '../model/brands'

/** The logo at its design size; `--logo-w` lets a layout scale every logo by the same factor. */
export function BrandLogo({ brand }: { brand: Brand }) {
  return (
    <img
      src={brand.logo}
      alt={brand.name}
      width={brand.width}
      height={brand.height}
      loading="lazy"
      style={{ '--logo-w': `${brand.width}px` } as CSSProperties}
    />
  )
}

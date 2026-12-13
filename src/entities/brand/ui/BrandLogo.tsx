import type { Brand } from '../model/brands'

export function BrandLogo({ brand }: { brand: Brand }) {
  return <img src={brand.logo} alt={brand.name} width={brand.width} height={brand.height} loading="lazy" />
}

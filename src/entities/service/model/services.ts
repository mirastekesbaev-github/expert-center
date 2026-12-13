import type { Localized } from '@/shared/i18n'

/**
 * Geometry comes from the Figma card: the photo box is 308.5 × 231, the
 * beige backdrop starts 32px from its top, products stick out above it.
 * `photo` and `shadow` are in those design pixels; the card scales them.
 */
export type Service = {
  title: Localized
  text: Localized
  image: string
  photo: { x: number; y: number; width: number }
  shadow: { x: number; width: number }
}

export const services: readonly Service[] = [
  {
    title: { ru: 'Фены и стайлеры', kk: 'Фендер мен стайлерлер' },
    text: { ru: 'Dyson · насадки и укладка', kk: 'Dyson · саптамалар мен сәндеу' },
    image: '/media/hairdryer.webp',
    photo: { x: 20.5, y: 6, width: 288 },
    shadow: { x: 40.5, width: 209.1 },
  },
  {
    title: { ru: 'Пылесосы', kk: 'Шаңсорғыштар' },
    text: { ru: 'Вертикальные и беспроводные', kk: 'Тік және сымсыз' },
    image: '/media/vacuum.webp',
    photo: { x: -4, y: -4.5, width: 317.4 },
    shadow: { x: 54.3, width: 199.8 },
  },
  {
    title: { ru: 'Кухонная техника', kk: 'Ас үй техникасы' },
    text: { ru: 'Кофемашины и другие приборы', kk: 'Кофемашиналар және басқа құрылғылар' },
    image: '/media/kitchen.webp',
    photo: { x: -21, y: -30.3, width: 373.6 },
    shadow: { x: 39.3, width: 230 },
  },
  {
    title: { ru: 'Бытовая техника', kk: 'Тұрмыстық техника' },
    text: { ru: 'Стиральные машины и другие приборы', kk: 'Кір жуғыш машиналар және басқа құрылғылар' },
    image: '/media/appliances.webp',
    photo: { x: -24, y: -19.2, width: 354 },
    shadow: { x: 39.3, width: 230 },
  },
]

/**
 * Geometry comes from the Figma card: the photo box is 308.5 × 231, the
 * beige backdrop starts 32px from its top, products stick out above it.
 * `photo` and `shadow` are in those design pixels; the card scales them.
 */
export type Service = {
  title: string
  text: string
  image: string
  photo: { x: number; y: number; width: number }
  shadow: { x: number; width: number }
}

export const services: readonly Service[] = [
  {
    title: 'Фены и стайлеры',
    text: 'Dyson · насадки и укладка',
    image: '/media/hairdryer.webp',
    photo: { x: 20.5, y: 6, width: 288 },
    shadow: { x: 40.5, width: 209.1 },
  },
  {
    title: 'Пылесосы',
    text: 'Вертикальные и беспроводные',
    image: '/media/vacuum.webp',
    photo: { x: -4, y: -4.5, width: 317.4 },
    shadow: { x: 54.3, width: 199.8 },
  },
  {
    title: 'Кухонная техника',
    text: 'Кофемашины и другие приборы',
    image: '/media/kitchen.webp',
    photo: { x: -21, y: -30.3, width: 373.6 },
    shadow: { x: 39.3, width: 230 },
  },
  {
    title: 'Бытовая техника',
    text: 'Стиральные машины и другие приборы',
    image: '/media/appliances.webp',
    photo: { x: -24, y: -19.2, width: 354 },
    shadow: { x: 39.3, width: 230 },
  },
]

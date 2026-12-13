export type Service = { title: string; text: string; image: string }

export const services: readonly Service[] = [
  { title: 'Фены и стайлеры', text: 'Dyson · насадки и укладка', image: '/media/hairdryer.webp' },
  { title: 'Пылесосы', text: 'Вертикальные и беспроводные', image: '/media/vacuum.webp' },
  { title: 'Кухонная техника', text: 'Кофемашины и другие приборы', image: '/media/kitchen.webp' },
  { title: 'Бытовая техника', text: 'Стиральные машины и другие приборы', image: '/media/appliances.webp' },
]

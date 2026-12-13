// TODO before launch: replace with real customer reviews.

export type Review = { name: string; initials: string; device: string; text: string; image: string }

export const reviews: readonly Review[] = [
  {
    name: 'Айгерим К.',
    initials: 'АК',
    device: 'Dyson Supersonic · замена платы',
    text: 'Фен перестал включаться — починили за два дня. Стоимость назвали заранее, без сюрпризов.',
    image: '/media/review-1.webp',
  },
  {
    name: 'Данияр М.',
    initials: 'ДМ',
    device: 'Dyson V11 · замена аккумулятора',
    text: 'Пылесос снова держит заряд как новый. Забрали из дома и привезли обратно — очень удобно.',
    image: '/media/review-2.webp',
  },
  {
    name: 'Ольга С.',
    initials: 'ОС',
    device: 'Кофемашина · ремонт помпы',
    text: 'Мастер объяснил, в чём была проблема, и показал старую деталь. Кофемашина работает отлично.',
    image: '/media/desk-parts.webp',
  },
]

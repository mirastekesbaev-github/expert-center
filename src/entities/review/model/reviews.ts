import type { Localized } from '@/shared/i18n'

// TODO before launch: replace with real customer reviews.

export type Review = { name: string; initials: string; device: Localized; text: Localized; image: string }

export const reviews: readonly Review[] = [
  {
    name: 'Айгерим К.',
    initials: 'АК',
    device: { ru: 'Dyson Supersonic · замена платы', kk: 'Dyson Supersonic · тақшаны ауыстыру' },
    text: {
      ru: 'Фен перестал включаться — починили за два дня. Стоимость назвали заранее, без сюрпризов.',
      kk: 'Фен қосылмай қалды — екі күнде жөндеп берді. Бағасын алдын ала айтты, ешқандай тосын жағдайсыз.',
    },
    image: '/media/review-1.webp',
  },
  {
    name: 'Данияр М.',
    initials: 'ДМ',
    device: { ru: 'Dyson V11 · замена аккумулятора', kk: 'Dyson V11 · аккумуляторды ауыстыру' },
    text: {
      ru: 'Пылесос снова держит заряд как новый. Забрали из дома и привезли обратно — очень удобно.',
      kk: 'Шаңсорғыш қайтадан жаңа сияқты зарядты ұстайды. Үйден алып кетіп, қайта әкеліп берді — өте ыңғайлы.',
    },
    image: '/media/review-2.webp',
  },
  {
    name: 'Ольга С.',
    initials: 'ОС',
    device: { ru: 'Кофемашина · ремонт помпы', kk: 'Кофемашина · помпаны жөндеу' },
    text: {
      ru: 'Мастер объяснил, в чём была проблема, и показал старую деталь. Кофемашина работает отлично.',
      kk: 'Шебер мәселенің неде екенін түсіндіріп, ескі бөлшекті көрсетті. Кофемашина тамаша жұмыс істейді.',
    },
    image: '/media/desk-parts.webp',
  },
]

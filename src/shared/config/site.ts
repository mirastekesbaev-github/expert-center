import type { Localized } from '@/shared/i18n'

// Site-wide settings: the menu and the center's contacts.
//
// TODO before launch: replace the placeholders from the design —
// the phone and WhatsApp numbers, Telegram and Instagram accounts, the address and
// the 2GIS card of the center and its coordinates.

export const navigation: readonly { id: 'services' | 'brands' | 'about' | 'process' | 'contacts'; label: Localized }[] = [
  { id: 'services', label: { ru: 'Услуги', kk: 'Қызметтер' } },
  { id: 'brands', label: { ru: 'Бренды', kk: 'Брендтер' } },
  { id: 'about', label: { ru: 'О центре', kk: 'Орталық туралы' } },
  { id: 'process', label: { ru: 'Процесс', kk: 'Процесс' } },
  { id: 'contacts', label: { ru: 'Контакты', kk: 'Байланыс' } },
]

export type SectionId = (typeof navigation)[number]['id'] | 'top' | 'faq' | 'request' | 'reviews'

export const contacts = {
  brand: 'Expert Center',
  hours: {
    ru: 'Принимаем технику ежедневно с 9:00 до 18:00, в воскресенье выходной.',
    kk: 'Техниканы күн сайын 9:00-ден 18:00-ге дейін қабылдаймыз, жексенбі — демалыс күні.',
  } satisfies Localized,
  hoursShort: { ru: 'Ежедневно 9:00–18:00, вс — выходной', kk: 'Күн сайын 9:00–18:00, жс — демалыс' } satisfies Localized,
  address: { ru: 'г. Алматы, ул. Кабанбай батыра, 150', kk: 'Алматы қ., Қабанбай батыр к-сі, 150' } satisfies Localized,
  /** Number for calls, in the international format. */
  phone: '+77000000000',
  whatsappPhone: '77000000000',
  telegram: 'https://t.me/expertcenter_kz',
  instagram: 'https://www.instagram.com/expertcenter.kz',
  twoGisUrl: 'https://2gis.kz/almaty/search/Expert%20Center',
  /** The pin on the map, [longitude, latitude]. Placeholder: take it from the center's 2GIS card. */
  coordinates: [76.9286, 43.2507] as readonly [number, number],
} as const

/**
 * Key for the live 2GIS map (MapGL JS API), from the build environment.
 * Without it the contacts section shows the drawn map scheme.
 */
export const twoGis = {
  key: import.meta.env.VITE_2GIS_KEY || undefined,
  styleId: import.meta.env.VITE_2GIS_STYLE || undefined,
}

export const phoneUrl = `tel:${contacts.phone}`

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${contacts.whatsappPhone}${text ? `?text=${encodeURIComponent(text)}` : ''}`

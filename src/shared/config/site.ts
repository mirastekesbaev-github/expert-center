import type { Localized } from '@/shared/i18n'

// Site-wide settings: the menu and the center's contacts.

export const navigation: readonly { id: 'services' | 'brands' | 'about' | 'process' | 'contacts'; label: Localized }[] = [
  { id: 'services', label: { ru: 'Услуги', kk: 'Қызметтер' } },
  { id: 'brands', label: { ru: 'Бренды', kk: 'Брендтер' } },
  { id: 'about', label: { ru: 'О центре', kk: 'Орталық туралы' } },
  { id: 'process', label: { ru: 'Процесс', kk: 'Процесс' } },
  { id: 'contacts', label: { ru: 'Контакты', kk: 'Байланыс' } },
]

export type SectionId = (typeof navigation)[number]['id'] | 'top' | 'faq' | 'request' | 'reviews'

const twoGisOrganizationId = '70000001120127084'

export const contacts = {
  brand: 'Expert Center',
  hours: {
    ru: 'Принимаем технику с понедельника по пятницу с 09:00 до 18:00. Суббота и воскресенье — выходные.',
    kk: 'Техниканы дүйсенбіден жұмаға дейін 09:00–18:00 аралығында қабылдаймыз. Сенбі мен жексенбі — демалыс күндері.',
  } satisfies Localized,
  hoursShort: { ru: 'Пн–пт 09:00–18:00, сб–вс — выходные', kk: 'Дс–жм 09:00–18:00, сб–жс — демалыс' } satisfies Localized,
  address: { ru: 'г. Шымкент, мкр-н Күншығыс, 45', kk: 'Шымкент қ., Күншығыс шағынауданы, 45' } satisfies Localized,
  /** Shared number for calls and WhatsApp, in international format. */
  phone: '+77057621666',
  instagram: 'https://www.instagram.com/expertcenter_dyson/',
  twoGisUrl: `https://2gis.kz/shymkent/firm/${twoGisOrganizationId}`,
  twoGisWidgetUrl: 'https://platform.2gis.com/api/map-constructor/widget?id=9e848c56-425c-4de6-821b-122ec123a305',
} as const

export const phoneUrl = `tel:${contacts.phone}`

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${contacts.phone.slice(1)}${text ? `?text=${encodeURIComponent(text)}` : ''}`

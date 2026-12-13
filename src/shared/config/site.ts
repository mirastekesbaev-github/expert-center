// Site-wide settings: the menu and the center's contacts.
//
// TODO before launch: replace the placeholders from the design —
// the WhatsApp number, Telegram and Instagram accounts, the address and
// the 2GIS card of the center.

export const navigation = [
  { id: 'services', label: 'Услуги' },
  { id: 'brands', label: 'Бренды' },
  { id: 'about', label: 'О центре' },
  { id: 'process', label: 'Процесс' },
  { id: 'contacts', label: 'Контакты' },
] as const

export type SectionId = (typeof navigation)[number]['id'] | 'top' | 'faq' | 'request' | 'reviews'

export const contacts = {
  brand: 'Expert Center',
  hours: 'Принимаем технику ежедневно с 9:00 до 18:00, в воскресенье выходной.',
  hoursShort: 'Ежедневно 9:00–18:00, вс — выходной',
  address: 'г. Алматы, ул. Кабанбай батыра, 150',
  whatsappPhone: '77000000000',
  telegram: 'https://t.me/expertcenter_kz',
  instagram: 'https://www.instagram.com/expertcenter.kz',
  twoGisUrl: 'https://2gis.kz/almaty/search/Expert%20Center',
} as const

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${contacts.whatsappPhone}${text ? `?text=${encodeURIComponent(text)}` : ''}`

// Every text and link of the landing page lives here, so the copy can be
// edited without touching the layout.
//
// TODO before launch (placeholders from the design):
//   - contacts.phone / whatsapp / telegram / instagram — real accounts
//   - contacts.address and contacts.twoGisUrl — the 2GIS card of the center
//   - reviews — real customer reviews

export const navigation = [
  { id: 'services', label: 'Услуги' },
  { id: 'brands', label: 'Бренды' },
  { id: 'about', label: 'О центре' },
  { id: 'process', label: 'Процесс' },
  { id: 'contacts', label: 'Контакты' },
] as const

export type SectionId = (typeof navigation)[number]['id'] | 'faq' | 'request' | 'reviews'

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

export const hero = {
  overline: 'Сервисный центр',
  title: ['Ремонт бытовой', 'техники'],
  lead: 'Диагностируем поломку, согласуем стоимость и вернём технику в работу.',
  cta: 'Записаться на диагностику',
}

export const services = [
  { title: 'Фены и стайлеры', text: 'Dyson · насадки и укладка', image: '/media/hairdryer.webp' },
  { title: 'Пылесосы', text: 'Вертикальные и беспроводные', image: '/media/vacuum.webp' },
  { title: 'Кухонная техника', text: 'Кофемашины и другие приборы', image: '/media/kitchen.webp' },
  { title: 'Бытовая техника', text: 'Стиральные машины и другие приборы', image: '/media/appliances.webp' },
] as const

export const about = {
  terms: {
    overline: 'О центре',
    title: ['Ремонт с понятными', 'условиями'],
    text: 'Покажем, что случилось с техникой, объясним, какие работы нужны, и согласуем стоимость до начала ремонта.',
    cta: 'Обсудить неисправность',
  },
  check: {
    overline: 'Перед выдачей',
    title: ['Проверка', 'после ремонта'],
    text: 'Включаем устройство и проверяем, как оно работает. При выдаче рассказываем, что отремонтировали.',
  },
}

export type AdvantageIcon = 'diagnostics' | 'masters' | 'delivery' | 'warranty' | 'parts' | 'payment'

export const advantages: { icon: AdvantageIcon; title: string; text: string }[] = [
  { icon: 'diagnostics', title: 'Бесплатная диагностика', text: 'Проверяем на профессиональном оборудовании и выдаём акт о состоянии техники.' },
  { icon: 'masters', title: 'Опытные мастера', text: 'Профильное образование и многолетняя практика ремонта.' },
  { icon: 'delivery', title: 'Доставка по Казахстану', text: 'Бесплатно заберём технику из дома и привезём обратно.' },
  { icon: 'warranty', title: 'Гарантия до 12 месяцев', text: 'На выполненную работу и установленные запчасти.' },
  { icon: 'parts', title: 'Свой склад запчастей', text: 'Более 90% деталей в наличии — ремонт без долгого ожидания.' },
  { icon: 'payment', title: 'Оплата по факту', text: 'Без предоплаты: платите, когда техника снова работает.' },
]

export const faq = [
  {
    question: 'Что нужно сообщить при обращении?',
    answer: 'Бренд и модель техники, что именно перестало работать и когда это началось. Если есть гарантийный талон или чек — возьмите их с собой.',
  },
  {
    question: 'Когда будет известна стоимость ремонта?',
    answer: 'После диагностики. Мастер назовёт точную стоимость работ и запчастей, и мы начнём ремонт только после вашего согласия.',
  },
  {
    question: 'Сколько займёт ремонт?',
    answer: 'Чаще всего от одного до трёх дней. Большинство запчастей есть на нашем складе, поэтому ждать доставку деталей обычно не нужно.',
  },
  {
    question: 'Какие бренды вы обслуживаете?',
    answer: 'Dyson, Samsung, LG, Bosch и другие популярные бренды бытовой техники. Если вашего бренда нет в списке — спросите, скорее всего, мы поможем.',
  },
]

export const reviews = [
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
] as const

export const footer = {
  about: 'Сервисный центр по ремонту бытовой техники. Честная диагностика, оригинальные запчасти и гарантия на работу.',
  copyright: `© ${new Date().getFullYear()} Expert Center. Все права защищены.`,
}

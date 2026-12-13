import type { Localized } from './locales'

/** <title>, description and Open Graph text of each language version. */
export const pageMeta: Localized<{ title: string; description: string; ogDescription: string; ogLocale: string }> = {
  ru: {
    title: 'Expert Center — ремонт бытовой техники',
    description:
      'Сервисный центр Expert Center: ремонт фенов, пылесосов, кофемашин и бытовой техники. Бесплатная диагностика, гарантия до 12 месяцев.',
    ogDescription: 'Диагностируем поломку, согласуем стоимость и вернём технику в работу.',
    ogLocale: 'ru_RU',
  },
  kk: {
    title: 'Expert Center — тұрмыстық техниканы жөндеу',
    description:
      'Expert Center сервис орталығы: фендерді, шаңсорғыштарды, кофемашиналарды және тұрмыстық техниканы жөндеу. Тегін диагностика, 12 айға дейін кепілдік.',
    ogDescription: 'Ақаулықты анықтаймыз, бағасын келісеміз және техниканы қайта іске қосамыз.',
    ogLocale: 'kk_KZ',
  },
}

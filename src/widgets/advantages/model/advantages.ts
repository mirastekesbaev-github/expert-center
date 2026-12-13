export type AdvantageIcon = 'diagnostics' | 'masters' | 'delivery' | 'warranty' | 'parts' | 'payment'

export const advantages: { icon: AdvantageIcon; title: string; text: string }[] = [
  { icon: 'diagnostics', title: 'Бесплатная диагностика', text: 'Проверяем на профессиональном оборудовании и выдаём акт о состоянии техники.' },
  { icon: 'masters', title: 'Опытные мастера', text: 'Профильное образование и многолетняя практика ремонта.' },
  { icon: 'delivery', title: 'Доставка по Казахстану', text: 'Бесплатно заберём технику из дома и привезём обратно.' },
  { icon: 'warranty', title: 'Гарантия до 12 месяцев', text: 'На выполненную работу и установленные запчасти.' },
  { icon: 'parts', title: 'Свой склад запчастей', text: 'Более 90% деталей в наличии — ремонт без долгого ожидания.' },
  { icon: 'payment', title: 'Оплата по факту', text: 'Без предоплаты: платите, когда техника снова работает.' },
]

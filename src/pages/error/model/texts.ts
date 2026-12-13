import type { Localized } from '@/shared/i18n'

/** 404 and 500 are errors; «soon» stands on the live domain until launch. */
export type ErrorCode = 404 | 500 | 'soon'

type ErrorText = {
  title: string
  lead: string
  call: string
  /** The amber button: home for the errors, WhatsApp before the launch. */
  next: string
  /** Above the title, in place of the big code. */
  badge?: string
}

/** What each page says, in both languages. */
export const errorTexts: Record<ErrorCode, Localized<ErrorText>> = {
  404: {
    ru: {
      title: 'Страница не найдена',
      lead: 'Возможно, ссылка устарела или в адресе опечатка. Вернитесь на главную — там всё о ремонте и записи на диагностику.',
      next: 'На главную',
      call: 'Позвонить',
    },
    kk: {
      title: 'Бет табылмады',
      lead: 'Сілтеме ескірген немесе мекенжайда қате болуы мүмкін. Басты бетке оралыңыз — онда жөндеу және диагностикаға жазылу туралы бәрі бар.',
      next: 'Басты бетке',
      call: 'Қоңырау шалу',
    },
  },
  500: {
    ru: {
      title: 'Что-то пошло не так',
      lead: 'На сервере произошла ошибка, мы уже разбираемся. Попробуйте обновить страницу чуть позже или позвоните нам.',
      next: 'На главную',
      call: 'Позвонить',
    },
    kk: {
      title: 'Бірдеңе дұрыс болмады',
      lead: 'Серверде қате орын алды, біз оны түзетіп жатырмыз. Бетті сәл кейінірек жаңартып көріңіз немесе бізге қоңырау шалыңыз.',
      next: 'Басты бетке',
      call: 'Қоңырау шалу',
    },
  },
  soon: {
    ru: {
      badge: 'Скоро открытие',
      title: 'Сайт в разработке',
      lead: 'Мы готовим новый сайт Expert Center. А ремонт уже работает: позвоните или напишите — подскажем по поломке и запишем на диагностику.',
      next: 'Написать в WhatsApp',
      call: 'Позвонить',
    },
    kk: {
      badge: 'Жақында ашылады',
      title: 'Сайт әзірленуде',
      lead: 'Біз Expert Center-дің жаңа сайтын дайындап жатырмыз. Ал жөндеу қазірдің өзінде жұмыс істейді: қоңырау шалыңыз немесе жазыңыз — ақаулық бойынша кеңес беріп, диагностикаға жазамыз.',
      next: 'WhatsApp-қа жазу',
      call: 'Қоңырау шалу',
    },
  },
}

import { useLocale } from '@/shared/i18n'
import { revealDelay } from '@/shared/lib'
import { advantages } from '../model/advantages'
import { AdvantageGlyph } from './AdvantageGlyph'
import './advantages.css'

const texts = {
  ru: {
    overline: 'Преимущества и процесс',
    title: ['Почему', 'выбирают нас'],
    lead: 'Берём на себя всё — от диагностики до доставки отремонтированной техники домой.',
  },
  kk: {
    overline: 'Артықшылықтар және жұмыс барысы',
    title: ['Неліктен', 'бізді таңдайды'],
    lead: 'Диагностикадан бастап жөнделген техниканы үйге жеткізуге дейін бәрін өз мойнымызға аламыз.',
  },
}

export function Advantages() {
  const locale = useLocale()
  const t = texts[locale]
  return (
    <section className="section advantages" id="process">
      <div className="container advantages__row">
        <div className="advantages__intro" data-reveal>
          <p className="overline">{t.overline}</p>
          <h2 className="title title--md">
            {t.title[0]}
            <br />
            {t.title[1]}
          </h2>
          <p className="lead lead--sm">{t.lead}</p>
        </div>
        <ul className="advantages__grid">
          {advantages.map((item, index) => (
            <li key={item.icon} data-reveal {...revealDelay(index % 3, 110)}>
              <AdvantageGlyph name={item.icon} className="advantages__icon" />
              <h3>{item.title[locale]}</h3>
              <p>{item.text[locale]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

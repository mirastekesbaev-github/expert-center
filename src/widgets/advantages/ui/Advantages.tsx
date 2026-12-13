import { revealDelay } from '@/shared/lib'
import { advantages } from '../model/advantages'
import { AdvantageGlyph } from './AdvantageGlyph'
import './advantages.css'

export function Advantages() {
  return (
    <section className="section advantages" id="process">
      <div className="container advantages__row">
        <div className="advantages__intro" data-reveal>
          <p className="overline">Преимущества и процесс</p>
          <h2 className="title title--md">
            Почему
            <br />
            выбирают нас
          </h2>
          <p className="lead lead--sm">Берём на себя всё — от диагностики до доставки отремонтированной техники домой.</p>
        </div>
        <ul className="advantages__grid">
          {advantages.map((item, index) => (
            <li key={item.title} data-reveal {...revealDelay(index % 3, 110)}>
              <AdvantageGlyph name={item.icon} className="advantages__icon" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

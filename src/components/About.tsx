import { about } from '../content'
import { ArrowRight } from './Icons'

export function About() {
  const { terms, check } = about
  return (
    <section className="section about" id="about">
      <div className="container about__row about__row--terms">
        <div className="about__photo">
          <span className="about__backing" aria-hidden />
          <img src="/media/workshop.webp" alt="Мастер ремонтирует пылесос в мастерской" width={630} height={420} loading="lazy" />
        </div>
        <div className="about__text">
          <p className="overline">{terms.overline}</p>
          <h2 className="title">
            {terms.title[0]}
            <br />
            {terms.title[1]}
          </h2>
          <p className="lead">{terms.text}</p>
          <a className="link-arrow" href="#request">
            {terms.cta}
            <ArrowRight size={20} />
          </a>
        </div>
      </div>

      <div className="container about__row about__row--check">
        <div className="about__text">
          <p className="overline">{check.overline}</p>
          <h2 className="title">
            {check.title[0]}
            <br />
            {check.title[1]}
          </h2>
          <p className="lead">{check.text}</p>
        </div>
        <div className="collage">
          <span className="collage__backing" aria-hidden />
          <img className="collage__a" src="/media/board-check.webp" alt="Проверка платы" width={245} height={182} loading="lazy" />
          <img className="collage__b" src="/media/desk-parts.webp" alt="Детали на рабочем столе" width={245} height={182} loading="lazy" />
          <img className="collage__c" src="/media/assembled-check.webp" alt="Проверка собранного пылесоса" width={454} height={416} loading="lazy" />
        </div>
      </div>
    </section>
  )
}

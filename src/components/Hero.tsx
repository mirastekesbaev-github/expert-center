import { hero } from '../content'
import { Header } from './Header'
import { ArrowRight } from './Icons'

export function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero__photo" src="/media/hero.webp" alt="" fetchPriority="high" />
      <div className="hero__shade" aria-hidden />
      <Header />
      <div className="hero__content">
        <p className="overline overline--light">{hero.overline}</p>
        <h1 className="hero__title">
          {hero.title[0]}
          <br />
          {hero.title[1]}
        </h1>
        <p className="hero__lead">{hero.lead}</p>
        <a className="button button--amber" href="#request">
          {hero.cta}
          <ArrowRight />
        </a>
      </div>
    </section>
  )
}

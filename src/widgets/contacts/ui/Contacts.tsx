import { contacts, socials } from '@/shared/config'
import { ArrowRight, SocialIcon } from '@/shared/ui'
import './contacts.css'

export function Contacts() {
  return (
    <section className="section contacts" id="contacts">
      <div className="container contacts__row">
        <div className="contacts__info" data-reveal="left">
          <p className="overline">Контакты</p>
          <h2 className="title">Как нас найти</h2>
          <p className="lead lead--sm">{contacts.hours}</p>
          <hr />
          <p className="contacts__label">Наши адреса</p>
          <hr />
          <p className="contacts__label">Мы в соцсетях</p>
          <ul className="contacts__socials">
            {socials.map(({ name, href }) => (
              <li key={name}>
                <a className="round-button" href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                  <SocialIcon name={name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="map" data-reveal="zoom">
          <img className="map__scheme" src="/media/map.svg" alt="" loading="lazy" />
          <span className="map__pin" aria-hidden />
          <div className="map__card">
            <p className="map__name">{contacts.brand}</p>
            <p className="map__address">
              {contacts.address}
              <br />
              {contacts.hoursShort}
            </p>
            <a className="button button--amber button--sm" href={contacts.twoGisUrl} target="_blank" rel="noopener noreferrer">
              Открыть в 2ГИС
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

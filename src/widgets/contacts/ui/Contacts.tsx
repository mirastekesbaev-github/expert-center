import { contacts, socials, twoGis } from '@/shared/config'
import { useLocale } from '@/shared/i18n'
import { ArrowRight, SocialIcon } from '@/shared/ui'
import { LiveMap } from './LiveMap'
import './contacts.css'

const texts = {
  ru: { overline: 'Контакты', title: 'Как нас найти', address: 'Наш адрес', socials: 'Мы в соцсетях', map: 'Открыть в 2ГИС' },
  kk: {
    overline: 'Байланыс',
    title: 'Бізді қалай табуға болады',
    address: 'Біздің мекенжайымыз',
    socials: 'Біз әлеуметтік желілердеміз',
    map: '2ГИС-те ашу',
  },
}

export function Contacts() {
  const locale = useLocale()
  const t = texts[locale]
  return (
    <section className="section contacts" id="contacts">
      <div className="container contacts__row">
        <div className="contacts__info" data-reveal="left">
          <p className="overline">{t.overline}</p>
          <h2 className="title">{t.title}</h2>
          <p className="lead lead--sm">{contacts.hours[locale]}</p>
          <hr />
          <p className="contacts__label">{t.address}</p>
          <p className="contacts__address">{contacts.address[locale]}</p>
          <hr />
          <p className="contacts__label">{t.socials}</p>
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
          {twoGis.key && <LiveMap apiKey={twoGis.key} center={contacts.coordinates} styleId={twoGis.styleId} />}
          <div className="map__card">
            <p className="map__name">{contacts.brand}</p>
            <p className="map__address">
              {contacts.address[locale]}
              <br />
              {contacts.hoursShort[locale]}
            </p>
            <a className="button button--amber button--sm" href={contacts.twoGisUrl} target="_blank" rel="noopener noreferrer">
              {t.map}
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

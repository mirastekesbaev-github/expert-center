import { contacts, socials } from '@/shared/config'
import { useLocale } from '@/shared/i18n'
import { ArrowRight, SocialIcon } from '@/shared/ui'
import './contacts.css'

const texts = {
  ru: {
    overline: 'Контакты',
    title: 'Как нас найти',
    address: 'Наш адрес',
    socials: 'Мы в соцсетях',
    map: 'Открыть карту в 2gis',
    mapTitle: 'Карта Expert Center в 2ГИС',
  },
  kk: {
    overline: 'Байланыс',
    title: 'Бізді қалай табуға болады',
    address: 'Біздің мекенжайымыз',
    socials: 'Біз әлеуметтік желілердеміз',
    map: 'Картаны 2gis-те ашу',
    mapTitle: '2ГИС-тегі Expert Center картасы',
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
          <div className="contacts__map-link">
            <a className="button button--amber button--sm" href={contacts.twoGisUrl} target="_blank" rel="noopener noreferrer">
              {t.map}
              <ArrowRight />
            </a>
          </div>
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
          {/* oxlint-disable-next-line react/iframe-missing-sandbox -- The cross-origin 2GIS embed requires scripts and its own origin. */}
          <iframe sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
            className="map__widget"
            src={contacts.twoGisWidgetUrl}
            title={t.mapTitle}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

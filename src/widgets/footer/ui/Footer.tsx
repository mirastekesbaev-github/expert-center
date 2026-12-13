import { services, type Service } from '@/entities/service'
import { contacts, navigation, socials } from '@/shared/config'
import { useLocale } from '@/shared/i18n'
import { MapPin, SocialIcon } from '@/shared/ui'
import './footer.css'

const texts = {
  ru: {
    about: 'Сервисный центр по ремонту бытовой техники. Честная диагностика, оригинальные запчасти и гарантия на работу.',
    services: 'Услуги',
    company: 'Компания',
    contact: 'Мы на связи',
    map: '2ГИС',
    rights: 'Все права защищены.',
  },
  kk: {
    about: 'Тұрмыстық техниканы жөндейтін сервис орталығы. Адал диагностика, түпнұсқа бөлшектер және жұмысқа кепілдік.',
    services: 'Қызметтер',
    company: 'Компания',
    contact: 'Байланыстамыз',
    map: '2ГИС',
    rights: 'Барлық құқықтар қорғалған.',
  },
}

const year = new Date().getFullYear()

type Props = { onPick: (service: Service) => void }

export function Footer({ onPick }: Props) {
  const locale = useLocale()
  const t = texts[locale]
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top" data-reveal>
          <div className="footer__brand">
            <p className="footer__logo">EXPERT CENTER</p>
            <p>{t.about}</p>
          </div>
          <div className="footer__columns">
            <div className="footer__col">
              <h3>{t.services}</h3>
              <ul>
                {services.map((service) => (
                  <li key={service.image}>
                    <button type="button" onClick={() => onPick(service)}>
                      {service.title[locale]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <nav className="footer__col" aria-label={t.company}>
              <h3>{t.company}</h3>
              <ul>
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label[locale]}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="footer__col">
              <h3>{t.contact}</h3>
              <ul>
                {socials.map(({ name, href }) => (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      <SocialIcon name={name} size={20} />
                      {name}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={contacts.twoGisUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin size={20} />
                    {t.map}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© {year} Expert Center. {t.rights}</p>
        </div>
      </div>
    </footer>
  )
}

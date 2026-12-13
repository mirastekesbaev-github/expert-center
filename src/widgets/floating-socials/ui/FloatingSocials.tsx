import { useEffect, useRef, type CSSProperties } from 'react'
import { phoneUrl, socials, type SocialName } from '@/shared/config'
import { useLocale, type Localized } from '@/shared/i18n'
import { Phone, SocialIcon } from '@/shared/ui'
import { trackSurfaces } from '../model/surface'
import './floating-socials.css'

const labels: Localized<Record<SocialName, string> & { group: string; call: string }> = {
  ru: { group: 'Связаться с нами', call: 'Позвонить', WhatsApp: 'Написать в WhatsApp', Telegram: 'Написать в Telegram', Instagram: 'Мы в Instagram' },
  kk: { group: 'Бізбен байланысу', call: 'Қоңырау шалу', WhatsApp: 'WhatsApp-қа жазу', Telegram: 'Telegram-ға жазу', Instagram: 'Біз Instagram-дамыз' },
}

/**
 * WhatsApp, Telegram and Instagram as glass buttons (like «Позвонить») floating
 * in the bottom-right corner, top to bottom. On phones a call button sits on
 * top of them: the hero's «Позвонить» moves here there (CSS).
 */
export function FloatingSocials() {
  const t = labels[useLocale()]
  const navRef = useRef<HTMLElement>(null)

  // Waves are light over the dark hero photo and dark over light sections.
  useEffect(() => {
    const buttons = [...(navRef.current?.querySelectorAll<HTMLElement>('a') ?? [])]
    return trackSurfaces(buttons, document.getElementById('top'))
  }, [])

  return (
    <nav ref={navRef} className="floating-socials" aria-label={t.group}>
      <a
        className="floating-socials__link floating-socials__link--phone"
        href={phoneUrl}
        aria-label={t.call}
        style={{ '--i': 0 } as CSSProperties}
      >
        <span className="floating-socials__icon">
          <Phone size={22} />
        </span>
      </a>
      {socials.map(({ name, href }, index) => (
        <a
          key={name}
          className={`floating-socials__link floating-socials__link--${name.toLowerCase()}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t[name]}
          style={{ '--i': index + 1 } as CSSProperties}
        >
          <span className="floating-socials__icon">
            <SocialIcon name={name} size={28} />
          </span>
          <span className="floating-socials__label" aria-hidden>
            {t[name]}
          </span>
        </a>
      ))}
    </nav>
  )
}

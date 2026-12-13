import { useEffect, useRef, type CSSProperties } from 'react'
import { socials, type SocialName } from '@/shared/config'
import { useLocale, type Localized } from '@/shared/i18n'
import { SocialIcon } from '@/shared/ui'
import { trackSurfaces } from '../model/surface'
import './floating-socials.css'

const labels: Localized<Record<SocialName, string> & { group: string }> = {
  ru: { group: 'Связаться с нами', WhatsApp: 'Написать в WhatsApp', Telegram: 'Написать в Telegram', Instagram: 'Мы в Instagram' },
  kk: { group: 'Бізбен байланысу', WhatsApp: 'WhatsApp-қа жазу', Telegram: 'Telegram-ға жазу', Instagram: 'Біз Instagram-дамыз' },
}

/** WhatsApp, Telegram and Instagram as glass buttons (like «Позвонить») floating in the bottom-right corner, top to bottom. */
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
      {socials.map(({ name, href }, index) => (
        <a
          key={name}
          className={`floating-socials__link floating-socials__link--${name.toLowerCase()}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t[name]}
          style={{ '--i': index } as CSSProperties}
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

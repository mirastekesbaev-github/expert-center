import { Instagram, Telegram, WhatsApp, type IconProps } from './icons'

const icons = { WhatsApp, Telegram, Instagram }

/** A social network's logo; `colored` paints Instagram in its own gradient. */
export function SocialIcon({ name, colored, ...props }: IconProps & { name: keyof typeof icons; colored?: boolean }) {
  if (name === 'Instagram') return <Instagram colored={colored} {...props} />
  const Icon = icons[name]
  return <Icon {...props} />
}

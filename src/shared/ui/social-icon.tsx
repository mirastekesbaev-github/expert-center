import { Instagram, Telegram, WhatsApp, type IconProps } from './icons'

const icons = { WhatsApp, Telegram, Instagram }

export function SocialIcon({ name, ...props }: IconProps & { name: keyof typeof icons }) {
  const Icon = icons[name]
  return <Icon {...props} />
}

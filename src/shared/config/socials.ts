import { contacts, whatsappUrl } from './site'

export const socials = [
  { name: 'WhatsApp', href: whatsappUrl() },
  { name: 'Telegram', href: contacts.telegram },
  { name: 'Instagram', href: contacts.instagram },
] as const

export type SocialName = (typeof socials)[number]['name']

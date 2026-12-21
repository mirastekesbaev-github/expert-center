import { whatsappUrl } from '@/shared/config'
import type { Locale, Localized } from '@/shared/i18n'
import { toE164 } from '@/shared/lib'
import type { RepairRequest } from './types'

const message: Localized<{ greeting: string; name: string; phone: string; problem: string }> = {
  ru: { greeting: 'Здравствуйте! Хочу записаться на диагностику.', name: 'Имя', phone: 'Телефон', problem: 'Неисправность' },
  kk: { greeting: 'Сәлеметсіз бе! Диагностикаға жазылғым келеді.', name: 'Аты', phone: 'Телефон', problem: 'Ақаулық' },
}

/** The WhatsApp text, in the language the visitor reads the site in. */
export function requestMessage({ name, phone, problem }: RepairRequest, locale: Locale = 'ru'): string {
  const t = message[locale]
  return [
    t.greeting,
    name.trim() && `${t.name}: ${name.trim()}`,
    `${t.phone}: ${toE164(phone)}`,
    problem.trim() && `${t.problem}: ${problem.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')
}

type Deps = {
  /** Language of the page: the message is written in it, the center calls back in it. */
  locale?: Locale
  endpoint?: string
  fetchImpl?: typeof fetch
  openWindow?: (url: string) => void
}

const mailEndpoint = '/request.php'

export async function sendRequest(request: RepairRequest, deps: Deps = {}): Promise<'sent' | 'whatsapp'> {
  const endpoint = deps.endpoint ?? import.meta.env.VITE_REQUEST_ENDPOINT ?? (import.meta.env.PROD ? mailEndpoint : '')
  if (endpoint) {
    const response = await (deps.fetchImpl ?? fetch)(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...request, phone: toE164(request.phone), locale: deps.locale ?? 'ru' }),
    })
    if (!response.ok || (endpoint === mailEndpoint && response.status !== 204)) {
      throw new Error(`Request failed with ${response.status}`)
    }
    return 'sent'
  }
  const open = deps.openWindow ?? ((url: string) => window.open(url, '_blank', 'noopener'))
  open(whatsappUrl(requestMessage(request, deps.locale)))
  return 'whatsapp'
}

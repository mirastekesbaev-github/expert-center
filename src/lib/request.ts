import { whatsappUrl } from '../content'
import { toE164 } from './phone'

export type RepairRequest = { name: string; phone: string; problem: string }

export type ValidationErrors = Partial<Record<keyof RepairRequest, string>>

export function requestMessage({ name, phone, problem }: RepairRequest): string {
  return [
    'Здравствуйте! Хочу записаться на диагностику.',
    name.trim() && `Имя: ${name.trim()}`,
    `Телефон: ${toE164(phone)}`,
    problem.trim() && `Неисправность: ${problem.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')
}

type Deps = {
  endpoint?: string
  fetchImpl?: typeof fetch
  openWindow?: (url: string) => void
}

/**
 * Sends the request to VITE_REQUEST_ENDPOINT when it is configured,
 * otherwise opens WhatsApp with the request already typed in.
 */
export async function sendRequest(request: RepairRequest, deps: Deps = {}): Promise<'sent' | 'whatsapp'> {
  const endpoint = deps.endpoint ?? import.meta.env.VITE_REQUEST_ENDPOINT
  if (endpoint) {
    const response = await (deps.fetchImpl ?? fetch)(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...request, phone: toE164(request.phone) }),
    })
    if (!response.ok) throw new Error(`Request failed with ${response.status}`)
    return 'sent'
  }
  const open = deps.openWindow ?? ((url: string) => window.open(url, '_blank', 'noopener'))
  open(whatsappUrl(requestMessage(request)))
  return 'whatsapp'
}

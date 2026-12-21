import { describe, expect, it, vi } from 'vitest'
import { requestMessage, sendRequest } from './send-request'

const request = { name: ' Айгерим ', phone: '+7 (701) 123-45-67', problem: 'Фен не включается' }

describe('requestMessage', () => {
  it('lists the filled fields and skips empty ones', () => {
    expect(requestMessage(request)).toBe(
      'Здравствуйте! Хочу записаться на диагностику.\nИмя: Айгерим\nТелефон: +77011234567\nНеисправность: Фен не включается',
    )
    expect(requestMessage({ name: '', phone: request.phone, problem: '  ' })).not.toMatch(/Имя|Неисправность/)
  })

  it('is written in Kazakh on the Kazakh version', () => {
    expect(requestMessage(request, 'kk')).toBe(
      'Сәлеметсіз бе! Диагностикаға жазылғым келеді.\nАты: Айгерим\nТелефон: +77011234567\nАқаулық: Фен не включается',
    )
  })
})

describe('sendRequest', () => {
  it('sends a deployed form to the site mail handler and requires its acknowledgement', async () => {
    vi.stubEnv('PROD', true)
    vi.stubEnv('VITE_REQUEST_ENDPOINT', undefined)
    try {
      const fetchImpl = vi.fn<typeof fetch>().mockResolvedValueOnce(new Response(null, { status: 204 }))
      await expect(sendRequest(request, { fetchImpl })).resolves.toBe('sent')
      expect(fetchImpl).toHaveBeenCalledWith('/request.php', expect.objectContaining({ method: 'POST' }))
      fetchImpl.mockResolvedValueOnce(new Response('<html>Login page</html>', { status: 200 }))
      await expect(sendRequest(request, { fetchImpl })).rejects.toThrow('200')
    } finally {
      vi.unstubAllEnvs()
    }
  })

  it('posts JSON to the endpoint when one is configured', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 }))
    await expect(sendRequest(request, { endpoint: '/api/request', fetchImpl })).resolves.toBe('sent')
    const [url, init] = fetchImpl.mock.calls[0]
    expect(url).toBe('/api/request')
    expect(JSON.parse(String(init?.body))).toEqual({ ...request, phone: '+77011234567', locale: 'ru' })
  })

  it('fails when the endpoint answers with an error', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 500 }))
    await expect(sendRequest(request, { endpoint: '/api/request', fetchImpl })).rejects.toThrow('500')
  })

  it('falls back to WhatsApp with the message typed in', async () => {
    const openWindow = vi.fn<(url: string) => void>()
    await expect(sendRequest(request, { endpoint: '', openWindow })).resolves.toBe('whatsapp')
    const url = new URL(openWindow.mock.calls[0][0])
    expect(url.hostname).toBe('wa.me')
    expect(url.searchParams.get('text')).toContain('Телефон: +77011234567')
  })
})

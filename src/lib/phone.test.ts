import { describe, expect, it } from 'vitest'
import { formatPhone, isValidPhone, nationalDigits, toE164 } from './phone'

describe('phone', () => {
  it.each([
    ['', ''],
    ['7', '+7 (7'],
    ['+7', ''],
    ['+7 701', '+7 (701)'],
    ['7011', '+7 (701) 1'],
    ['70112345', '+7 (701) 123-45'],
    ['7011234567', '+7 (701) 123-45-67'],
    ['87011234567', '+7 (701) 123-45-67'],
    ['+7 (701) 123-45-67', '+7 (701) 123-45-67'],
    ['+7 (701) 123-45-6789', '+7 (701) 123-45-67'],
  ])('formats %j as %j', (input, expected) => {
    expect(formatPhone(input)).toBe(expected)
  })

  it('keeps reformatting stable while the user types into a formatted value', () => {
    let value = ''
    for (const digit of '7011234567') value = formatPhone(value + digit)
    expect(value).toBe('+7 (701) 123-45-67')
  })

  it('validates only complete numbers', () => {
    expect(isValidPhone('+7 (701) 123-45-67')).toBe(true)
    expect(isValidPhone('+7 (701) 123-45')).toBe(false)
    expect(isValidPhone('')).toBe(false)
  })

  it('converts to E.164', () => {
    expect(nationalDigits('8 701 123 45 67')).toBe('7011234567')
    expect(toE164('+7 (701) 123-45-67')).toBe('+77011234567')
  })
})

// Kazakhstan numbers: +7 (XXX) XXX-XX-XX.

/** Returns the ten national digits typed so far (without the country code). */
export function nationalDigits(input: string): string {
  let digits = input.replace(/\D/g, '')
  if (input.trim().startsWith('+')) digits = digits.slice(1)
  else if (digits.length === 11 && /^[78]/.test(digits)) digits = digits.slice(1)
  return digits.slice(0, 10)
}

export function formatPhone(input: string): string {
  const d = nationalDigits(input)
  if (!d) return ''
  let out = `+7 (${d.slice(0, 3)}`
  if (d.length >= 3) out += ')'
  if (d.length > 3) out += ` ${d.slice(3, 6)}`
  if (d.length > 6) out += `-${d.slice(6, 8)}`
  if (d.length > 8) out += `-${d.slice(8, 10)}`
  return out
}

export function isValidPhone(input: string): boolean {
  return nationalDigits(input).length === 10
}

/** E.164 form for sending, e.g. +77011234567. */
export function toE164(input: string): string {
  return `+7${nationalDigits(input)}`
}

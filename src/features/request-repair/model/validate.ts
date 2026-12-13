import { isValidPhone } from '@/shared/lib'
import type { RepairRequest, ValidationError, ValidationErrors } from './types'

export const NAME_MAX = 50

// Letters of any alphabet (Kazakh, Russian, Latin…), with spaces, hyphens,
// apostrophes and dots between them: "Анна-Мария", "O'Neil", "Ж. Ахмет".
const NAME_PATTERN = /^\p{L}[\p{L}\p{M} '’.-]*$/u

export function validateName(value: string): ValidationError | undefined {
  const name = value.trim()
  if (!name) return 'required'
  if (!NAME_PATTERN.test(name)) return 'invalid'
  if ((name.match(/\p{L}/gu) ?? []).length < 2) return 'short'
  if (name.length > NAME_MAX) return 'long'
  return undefined
}

export function validateRequest(request: RepairRequest): ValidationErrors {
  const errors: ValidationErrors = {}
  const name = validateName(request.name)
  if (name) errors.name = name
  if (!request.phone.trim()) errors.phone = 'required'
  else if (!isValidPhone(request.phone)) errors.phone = 'invalid'
  return errors
}

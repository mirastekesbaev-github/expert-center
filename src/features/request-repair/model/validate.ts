import { isValidPhone } from '@/shared/lib'
import type { RepairRequest, ValidationErrors } from './types'

export function validateRequest(request: RepairRequest): ValidationErrors {
  const errors: ValidationErrors = {}
  if (!request.phone.trim()) errors.phone = 'Укажите номер телефона'
  else if (!isValidPhone(request.phone)) errors.phone = 'Проверьте номер: нужно 10 цифр после +7'
  return errors
}

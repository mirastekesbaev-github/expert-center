import { isValidPhone } from '@/shared/lib'
import type { RepairRequest, ValidationErrors } from './types'

export function validateRequest(request: RepairRequest): ValidationErrors {
  const errors: ValidationErrors = {}
  if (!request.phone.trim()) errors.phone = 'required'
  else if (!isValidPhone(request.phone)) errors.phone = 'invalid'
  return errors
}

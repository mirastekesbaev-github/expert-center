import { describe, expect, it } from 'vitest'
import { validateRequest } from './validate'

describe('validateRequest', () => {
  it('needs a complete phone number and nothing else', () => {
    expect(validateRequest({ name: '', phone: '', problem: '' })).toEqual({ phone: 'Укажите номер телефона' })
    expect(validateRequest({ name: '', phone: '+7 (701) 12', problem: '' }).phone).toMatch(/10 цифр/)
    expect(validateRequest({ name: '', phone: '+7 (701) 123-45-67', problem: '' })).toEqual({})
  })
})

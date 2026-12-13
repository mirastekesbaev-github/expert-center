import { describe, expect, it } from 'vitest'
import { validateRequest } from './validate'

describe('validateRequest', () => {
  it('needs a complete phone number and nothing else', () => {
    expect(validateRequest({ name: '', phone: '', problem: '' })).toEqual({ phone: 'required' })
    expect(validateRequest({ name: '', phone: '+7 (701) 12', problem: '' })).toEqual({ phone: 'invalid' })
    expect(validateRequest({ name: '', phone: '+7 (701) 123-45-67', problem: '' })).toEqual({})
  })
})

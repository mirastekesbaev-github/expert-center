import { describe, expect, it } from 'vitest'
import { validateName, validateRequest } from './validate'

const valid = { name: 'Айгерим', phone: '+7 (701) 123-45-67', problem: '' }

describe('validateName', () => {
  it.each(['Айгерим', 'Данияр М.', 'Анна-Мария', "O'Neil", 'Жанар Әбілқызы', 'John Smith', 'Ж. Ахмет', '  Ольга  '])(
    'accepts %s',
    (name) => expect(validateName(name)).toBeUndefined(),
  )

  it('needs a name', () => {
    expect(validateName('')).toBe('required')
    expect(validateName('   ')).toBe('required')
  })

  it.each(['Айгерим1', '@nna', 'Иван!', '-Ольга', '123'])('rejects %s', (name) => expect(validateName(name)).toBe('invalid'))

  it('needs at least two letters', () => expect(validateName('А')).toBe('short'))

  it('allows at most 50 characters', () => {
    expect(validateName('А'.repeat(50))).toBeUndefined()
    expect(validateName('А'.repeat(51))).toBe('long')
  })
})

describe('validateRequest', () => {
  it('checks the name and the phone, the problem is optional', () => {
    expect(validateRequest({ name: '', phone: '', problem: '' })).toEqual({ name: 'required', phone: 'required' })
    expect(validateRequest({ ...valid, phone: '+7 (701) 12' })).toEqual({ phone: 'invalid' })
    expect(validateRequest({ ...valid, name: 'А' })).toEqual({ name: 'short' })
    expect(validateRequest(valid)).toEqual({})
  })
})

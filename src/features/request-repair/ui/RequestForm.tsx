import { useEffect, useRef, useState, type FormEvent } from 'react'
import { formatPhone } from '@/shared/lib'
import { ArrowRight } from '@/shared/ui'
import { sendRequest } from '../model/send-request'
import type { RepairRequest, RequestTopic, ValidationErrors } from '../model/types'
import { validateRequest } from '../model/validate'
import './request-form.css'

type Status = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error'

type Props = {
  /** Service picked on a card: put it at the start of the problem text. */
  topic?: RequestTopic
  send?: typeof sendRequest
}

export function RequestForm({ topic, send = sendRequest }: Props) {
  const [values, setValues] = useState<RepairRequest>({ name: '', phone: '', problem: '' })
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const problemRef = useRef<HTMLTextAreaElement>(null)

  // A newly picked service replaces the problem text (state adjusted during render).
  const [appliedTopic, setAppliedTopic] = useState<number>()
  if (topic && topic.key !== appliedTopic) {
    setAppliedTopic(topic.key)
    setValues((current) => ({ ...current, problem: `${topic.value}: ` }))
  }

  useEffect(() => {
    if (topic) problemRef.current?.focus({ preventScroll: true })
  }, [topic])

  const update = (field: keyof RepairRequest, value: string) => {
    setValues((current) => ({ ...current, [field]: field === 'phone' ? formatPhone(value) : value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateRequest(values)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    try {
      setStatus(await send(values))
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="request__card request__done" role="status">
        <h3>Заявка отправлена</h3>
        <p>Мы перезвоним в рабочее время и подберём удобное время для диагностики.</p>
      </div>
    )
  }

  return (
    <form className="request__card" noValidate onSubmit={onSubmit} aria-label="Заявка на диагностику">
      <div className="request__pair">
        <div className="field">
          <label htmlFor="request-name">Имя</label>
          <input
            id="request-name"
            name="name"
            autoComplete="name"
            placeholder="Как к вам обращаться"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="request-phone">Телефон</label>
          <input
            id="request-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
          />
          {errors.phone && (
            <small id="phone-error" className="field__error">
              {errors.phone}
            </small>
          )}
        </div>
      </div>
      <div className="field">
        <label htmlFor="request-problem">Что случилось с техникой?</label>
        <textarea
          id="request-problem"
          ref={problemRef}
          name="problem"
          rows={4}
          placeholder="Бренд, модель и что перестало работать"
          value={values.problem}
          onChange={(event) => update('problem', event.target.value)}
        />
      </div>
      <div className="request__actions">
        <button className="button button--amber" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
          <ArrowRight />
        </button>
        {status === 'whatsapp' && (
          <p className="request__note" role="status">
            Мы открыли WhatsApp с текстом заявки — осталось нажать «Отправить».
          </p>
        )}
        {status === 'error' && (
          <p className="request__note request__note--error" role="alert">
            Не получилось отправить заявку. Попробуйте ещё раз или напишите нам в WhatsApp.
          </p>
        )}
      </div>
    </form>
  )
}

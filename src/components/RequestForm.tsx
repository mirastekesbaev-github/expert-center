import { useEffect, useRef, useState, type FormEvent } from 'react'
import { formatPhone, isValidPhone } from '../lib/phone'
import { sendRequest, type RepairRequest, type ValidationErrors } from '../lib/request'
import { ArrowRight } from './Icons'

type Status = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error'

type Props = {
  /** Service picked on a card: put it at the start of the problem text. */
  topic?: { value: string; key: number }
  send?: typeof sendRequest
}

export function validate(request: RepairRequest): ValidationErrors {
  const errors: ValidationErrors = {}
  if (!request.phone.trim()) errors.phone = 'Укажите номер телефона'
  else if (!isValidPhone(request.phone)) errors.phone = 'Проверьте номер: нужно 10 цифр после +7'
  return errors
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
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    try {
      setStatus(await send(values))
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section request" id="request">
      <div className="container request__row">
        <div className="request__intro">
          <p className="overline">Заявка на ремонт</p>
          <h2 className="title">
            Запишитесь
            <br />
            на диагностику
          </h2>
          <p className="lead">
            Оставьте номер телефона. Мы уточним, что случилось с техникой, и подберём время для диагностики.
          </p>
        </div>

        {status === 'sent' ? (
          <div className="request__card request__done" role="status">
            <h3>Заявка отправлена</h3>
            <p>Мы перезвоним в рабочее время и подберём удобное время для диагностики.</p>
          </div>
        ) : (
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
        )}
      </div>
    </section>
  )
}

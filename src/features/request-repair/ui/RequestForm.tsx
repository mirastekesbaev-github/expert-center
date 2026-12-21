import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useLocale, type Localized } from '@/shared/i18n'
import { formatPhone } from '@/shared/lib'
import { ArrowRight } from '@/shared/ui'
import { sendRequest } from '../model/send-request'
import type { RepairRequest, ValidationError, ValidationErrors } from '../model/types'
import { NAME_MAX, validateRequest } from '../model/validate'
import './request-form.css'

type Status = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error'

const texts: Localized<{
  form: string
  name: string
  namePlaceholder: string
  phone: string
  problem: string
  problemPlaceholder: string
  submit: string
  whatsapp: string
  error: string
  sentTitle: string
  sentText: string
  close: string
  errors: { name: Record<ValidationError, string>; phone: Partial<Record<ValidationError, string>> }
}> = {
  ru: {
    form: 'Заявка на диагностику',
    name: 'Имя',
    namePlaceholder: 'Как к вам обращаться',
    phone: 'Телефон',
    problem: 'Что случилось с техникой?',
    problemPlaceholder: 'Бренд, модель и что перестало работать',
    submit: 'Отправить заявку',
    whatsapp: 'Мы открыли WhatsApp с текстом заявки — осталось нажать «Отправить».',
    error: 'Не получилось отправить заявку. Попробуйте ещё раз или напишите нам в WhatsApp.',
    sentTitle: 'Заявка отправлена',
    sentText: 'Мы перезвоним в рабочее время и подберём удобное время для диагностики.',
    close: 'Закрыть',
    errors: {
      name: {
        required: 'Укажите, как к вам обращаться',
        invalid: 'Только буквы, пробел, дефис и апостроф',
        short: 'Слишком коротко — нужно минимум 2 буквы',
        long: `Не длиннее ${NAME_MAX} символов`,
      },
      phone: { required: 'Укажите номер телефона', invalid: 'Проверьте номер: нужно 10 цифр после +7' },
    },
  },
  kk: {
    form: 'Диагностикаға өтінім',
    name: 'Атыңыз',
    namePlaceholder: 'Сізге қалай жүгінейік',
    phone: 'Телефон',
    problem: 'Техникаға не болды?',
    problemPlaceholder: 'Бренд, модель және не істемей қалды',
    submit: 'Өтінім жіберу',
    whatsapp: 'WhatsApp-ты өтінім мәтінімен аштық — тек «Жіберу» түймесін басыңыз.',
    error: 'Өтінімді жіберу мүмкін болмады. Қайталап көріңіз немесе бізге WhatsApp-қа жазыңыз.',
    sentTitle: 'Өтінім жіберілді',
    sentText: 'Жұмыс уақытында қайта қоңырау шалып, диагностикаға ыңғайлы уақыт таңдаймыз.',
    close: 'Жабу',
    errors: {
      name: {
        required: 'Сізге қалай жүгінуге болатынын көрсетіңіз',
        invalid: 'Тек әріптер, бос орын, дефис және апостроф',
        short: 'Тым қысқа — кемінде 2 әріп керек',
        long: `${NAME_MAX} таңбадан аспауы керек`,
      },
      phone: { required: 'Телефон нөмірін көрсетіңіз', invalid: 'Нөмірді тексеріңіз: +7-ден кейін 10 цифр болуы керек' },
    },
  },
}

type Props = {
  send?: typeof sendRequest
}

export function RequestForm({ send = sendRequest }: Props) {
  const locale = useLocale()
  const t = texts[locale]
  const [values, setValues] = useState<RepairRequest>({ name: '', phone: '', problem: '' })
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const confirmation = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (status === 'sent' && confirmation.current && !confirmation.current.open) {
      confirmation.current.showModal()
    }
  }, [status])

  const update = (field: keyof RepairRequest, value: string) => {
    setValues((current) => ({ ...current, [field]: field === 'phone' ? formatPhone(value) : value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending' || status === 'sent') return
    const found = validateRequest(values)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    try {
      const result = await send(values, { locale })
      if (result === 'sent') setValues({ name: '', phone: '', problem: '' })
      setStatus(result)
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="request__card" noValidate onSubmit={onSubmit} aria-label={t.form}>
      <div className="request__pair">
        <div className="field">
          <label htmlFor="request-name">{t.name}</label>
          <input
            id="request-name"
            name="name"
            autoComplete="name"
            placeholder={t.namePlaceholder}
            required
            maxLength={NAME_MAX + 10}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
          />
          {errors.name && (
            // A new key replays the appearance when the message changes.
            <small key={errors.name} id="name-error" className="field__error">
              {t.errors.name[errors.name]}
            </small>
          )}
        </div>
        <div className="field">
          <label htmlFor="request-phone">{t.phone}</label>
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
            <small key={errors.phone} id="phone-error" className="field__error">
              {t.errors.phone[errors.phone]}
            </small>
          )}
        </div>
      </div>
      <div className="field">
        <label htmlFor="request-problem">{t.problem}</label>
        <textarea
          id="request-problem"
          name="problem"
          rows={4}
            maxLength={2000}
          placeholder={t.problemPlaceholder}
          value={values.problem}
          onChange={(event) => update('problem', event.target.value)}
        />
      </div>
      <div className="request__actions">
        <button className="button button--amber" type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}>
          {t.submit}
          {status === 'sending' ? <span className="request__spinner" aria-hidden /> : <ArrowRight />}
        </button>
        {status === 'whatsapp' && (
          <p className="request__note" role="status">
            {t.whatsapp}
          </p>
        )}
        {status === 'error' && (
          <p className="request__note request__note--error" role="alert">
            {t.error}
          </p>
        )}
      </div>
      <dialog
        className="request__confirmation"
        ref={confirmation}
        aria-labelledby="request-confirmation-title"
        aria-describedby="request-confirmation-text"
        onClose={() => setStatus('idle')}
      >
        <span className="request__confirmation-icon" aria-hidden>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 id="request-confirmation-title">{t.sentTitle}</h3>
        <p id="request-confirmation-text">{t.sentText}</p>
        <button className="button button--amber request__confirmation-close" type="button" onClick={() => confirmation.current?.close()}>
          {t.close}
        </button>
      </dialog>
    </form>
  )
}

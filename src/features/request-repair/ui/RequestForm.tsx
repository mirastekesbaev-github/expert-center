import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useLocale, type Localized } from '@/shared/i18n'
import { formatPhone } from '@/shared/lib'
import { ArrowRight } from '@/shared/ui'
import { sendRequest } from '../model/send-request'
import type { RepairRequest, RequestTopic, ValidationError, ValidationErrors } from '../model/types'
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
  sending: string
  whatsapp: string
  error: string
  sentTitle: string
  sentText: string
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
    sending: 'Отправляем…',
    whatsapp: 'Мы открыли WhatsApp с текстом заявки — осталось нажать «Отправить».',
    error: 'Не получилось отправить заявку. Попробуйте ещё раз или напишите нам в WhatsApp.',
    sentTitle: 'Заявка отправлена',
    sentText: 'Мы перезвоним в рабочее время и подберём удобное время для диагностики.',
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
    sending: 'Жіберіп жатырмыз…',
    whatsapp: 'WhatsApp-ты өтінім мәтінімен аштық — тек «Жіберу» түймесін басыңыз.',
    error: 'Өтінімді жіберу мүмкін болмады. Қайталап көріңіз немесе бізге WhatsApp-қа жазыңыз.',
    sentTitle: 'Өтінім жіберілді',
    sentText: 'Жұмыс уақытында қайта қоңырау шалып, диагностикаға ыңғайлы уақыт таңдаймыз.',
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
  /** Service picked on a card: put it at the start of the problem text. */
  topic?: RequestTopic
  send?: typeof sendRequest
}

export function RequestForm({ topic, send = sendRequest }: Props) {
  const locale = useLocale()
  const t = texts[locale]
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
      setStatus(await send(values, { locale }))
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="request__card request__done" role="status">
        <h3>{t.sentTitle}</h3>
        <p>{t.sentText}</p>
      </div>
    )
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
          ref={problemRef}
          name="problem"
          rows={4}
          placeholder={t.problemPlaceholder}
          value={values.problem}
          onChange={(event) => update('problem', event.target.value)}
        />
      </div>
      <div className="request__actions">
        <button className="button button--amber" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t.sending : t.submit}
          <ArrowRight />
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
    </form>
  )
}

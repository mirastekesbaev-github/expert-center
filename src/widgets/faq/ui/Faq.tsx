import { useId, useState } from 'react'
import { faq } from '../model/faq'
import { revealDelay } from '@/shared/lib'
import { ChevronDown } from '@/shared/ui'
import './faq.css'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const baseId = useId()

  return (
    <section className="section faq" id="faq">
      <div className="container faq__inner">
        <p className="overline" data-reveal>
          Вопросы и ответы
        </p>
        <h2 className="title title--md" data-reveal>
          Что важно знать
        </h2>
        <div className="faq__list">
          {faq.map((item, index) => {
            const open = openIndex === index
            const panelId = `${baseId}-${index}`
            return (
              <div key={item.question} className="faq__item" data-open={open} data-reveal {...revealDelay(index, 80)}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    {item.question}
                    <ChevronDown className="faq__chevron" />
                  </button>
                </h3>
                {/* Always rendered so it can animate; inert keeps a closed answer
                    out of the tab order and away from screen readers. */}
                <div id={panelId} role="region" className="faq__answer" aria-hidden={!open} inert={!open}>
                  <div className="faq__answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

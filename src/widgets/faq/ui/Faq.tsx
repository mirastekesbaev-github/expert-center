import { useId, useState } from 'react'
import { faq } from '../model/faq'
import { ChevronDown } from '@/shared/ui'
import './faq.css'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const baseId = useId()

  return (
    <section className="section faq" id="faq">
      <div className="container faq__inner">
        <p className="overline">Вопросы и ответы</p>
        <h2 className="title title--md">Что важно знать</h2>
        <div className="faq__list">
          {faq.map((item, index) => {
            const open = openIndex === index
            const panelId = `${baseId}-${index}`
            return (
              <div key={item.question} className="faq__item" data-open={open}>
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
                <div id={panelId} role="region" className="faq__answer" hidden={!open}>
                  <p>{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

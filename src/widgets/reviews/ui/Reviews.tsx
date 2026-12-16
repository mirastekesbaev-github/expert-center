import { useLayoutEffect, useRef, useState } from 'react'
import { ReviewCard, reviews } from '@/entities/review'
import { useLocale } from '@/shared/i18n'
import { ArrowLeft, ArrowRight } from '@/shared/ui'
import { slideIn, slideOut } from '../lib/slide'
import './reviews.css'

const texts = {
  ru: { overline: 'Отзывы', title: 'Что говорят клиенты', prev: 'Предыдущий отзыв', next: 'Следующий отзыв' },
  kk: { overline: 'Пікірлер', title: 'Клиенттер не дейді', prev: 'Алдыңғы пікір', next: 'Келесі пікір' },
}

export function Reviews() {
  const t = texts[useLocale()]
  // `direction` is the way the last click moved the row: 1, -1 or 0.
  // A new object on every click, so the effect below runs for each of them.
  const [slide, setSlide] = useState({ start: 0, direction: 0 })
  const { start } = slide
  const count = reviews.length
  // Cards are rotated so the carousel never runs out on any screen width;
  // CSS decides how many of them are visible (3 / 2 / 1).
  const ordered = reviews.map((_, i) => reviews[(start + i) % count])
  const listRef = useRef<HTMLUListElement>(null)
  const move = (step: number) => {
    slideOut(listRef.current, step)
    setSlide((value) => ({ start: (value.start + step + count) % count, direction: step }))
  }

  // After the cards are rotated, slide the row into place.
  useLayoutEffect(() => {
    slideIn(listRef.current, slide.direction)
  }, [slide])

  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="reviews__intro" data-reveal>
          <p className="overline">{t.overline}</p>
          <h2 className="title title--md">{t.title}</h2>
        </div>
        <div className="reviews__carousel" data-reveal="zoom">
          <ul ref={listRef} className="reviews__list" aria-live="polite">
            {ordered.map((review, index) => (
              <ReviewCard key={review.name} review={review} position={index} />
            ))}
          </ul>
          <div className="reviews__controls">
            <button type="button" className="round-button" aria-label={t.prev} onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button type="button" className="round-button" aria-label={t.next} onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

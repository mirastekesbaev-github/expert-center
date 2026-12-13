import { useState } from 'react'
import { ReviewCard, reviews } from '@/entities/review'
import { ArrowLeft, ArrowRight } from '@/shared/ui'
import './reviews.css'

export function Reviews() {
  const [start, setStart] = useState(0)
  const count = reviews.length
  // Cards are rotated so the carousel never runs out on any screen width;
  // CSS decides how many of them are visible (3 / 2 / 1).
  const ordered = reviews.map((_, i) => reviews[(start + i) % count])
  const move = (step: number) => setStart((value) => (value + step + count) % count)

  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="reviews__intro" data-reveal>
          <p className="overline">Отзывы</p>
          <h2 className="title title--md">Что говорят клиенты</h2>
        </div>
        <div className="reviews__carousel" data-reveal="zoom">
          <button type="button" className="round-button reviews__prev" aria-label="Предыдущий отзыв" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <ul className="reviews__list" aria-live="polite">
            {ordered.map((review, index) => (
              <ReviewCard key={review.name} review={review} position={index} />
            ))}
          </ul>
          <button type="button" className="round-button reviews__next" aria-label="Следующий отзыв" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  )
}

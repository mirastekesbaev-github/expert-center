import { useState } from 'react'
import { reviews } from '../content'
import { ArrowLeft, ArrowRight } from './Icons'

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
        <div className="reviews__intro">
          <p className="overline">Отзывы</p>
          <h2 className="title title--md">Что говорят клиенты</h2>
        </div>
        <div className="reviews__carousel">
          <button type="button" className="round-button reviews__prev" aria-label="Предыдущий отзыв" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <ul className="reviews__list" aria-live="polite">
            {ordered.map((review, index) => (
              <li key={review.name} className="review" data-position={index}>
                <img className="review__photo" src={review.image} alt="" loading="lazy" />
                <div className="review__card">
                  <span className="review__avatar" aria-hidden>
                    {review.initials}
                  </span>
                  <p className="review__name">{review.name}</p>
                  <p className="review__device">{review.device}</p>
                  <blockquote>«{review.text}»</blockquote>
                  <p className="review__stars" aria-label="Оценка 5 из 5">
                    ★★★★★
                  </p>
                </div>
              </li>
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

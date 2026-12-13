import type { Review } from '../model/reviews'
import './review-card.css'

type Props = { review: Review; position: number }

export function ReviewCard({ review, position }: Props) {
  return (
    <li className="review" data-position={position}>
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
  )
}

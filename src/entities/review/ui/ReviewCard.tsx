import { useLocale } from '@/shared/i18n'
import type { Review } from '../model/reviews'
import './review-card.css'

type Props = { review: Review; position: number }

const rating = { ru: 'Оценка 5 из 5', kk: 'Баға: 5-тен 5' }

export function ReviewCard({ review, position }: Props) {
  const locale = useLocale()
  return (
    <li className="review" data-position={position}>
      <img className="review__photo" src={review.image} alt="" loading="lazy" />
      <div className="review__card">
        <span className="review__avatar" aria-hidden>
          {review.initials}
        </span>
        <p className="review__name">{review.name}</p>
        <p className="review__device">{review.device[locale]}</p>
        <blockquote>«{review.text[locale]}»</blockquote>
        <p className="review__stars" aria-label={rating[locale]}>
          ★★★★★
        </p>
      </div>
    </li>
  )
}

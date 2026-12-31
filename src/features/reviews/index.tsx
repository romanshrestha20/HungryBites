import { eligibleContent } from '../../shared/publication';
import type { Approval } from '../../shared/publication';
import { webLink } from '../../shared/format';
import { SectionHeading } from '../../shared/ui/SectionHeading';

interface Review {
  id: string;
  quote: string;
  reviewer: string;
  source: string;
  approval: Approval;
}
const currentReviews: readonly Review[] = [];

export function CustomerReviews({ reviews = currentReviews, today }: { reviews?: readonly Review[]; today?: string } = {}) {
  const eligible = reviews.flatMap((review) => {
    const source = webLink(review.source);
    return source && review.quote.trim() && review.reviewer.trim() && eligibleContent(review.approval, today)
      ? [{ ...review, source }] : [];
  });
  if (!eligible.length) return null;

  return <section className="utility-section" data-theme="nordic-light" aria-labelledby="reviews-title">
    <div className="wrap">
      <SectionHeading id="reviews-title" title="Customer reviews" />
      {eligible.map((review) => <figure key={review.id}>
        <blockquote>{review.quote}</blockquote>
        <figcaption>{review.reviewer} · <a href={review.source} rel="noreferrer">Review source</a></figcaption>
      </figure>)}
    </div>
  </section>;
}

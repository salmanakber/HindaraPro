import { Star } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  FOUNDER_PROFILE,
  STUDIO_RATING_SUMMARY,
} from '../data/portfolio';

function FiveStars({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-1" aria-label={label}>
      {[0, 1, 2, 3, 4].map((index) => (
        <Star
          key={index}
          className="h-4 w-4 fill-amber-400 text-amber-400"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 bg-[#F7F5FC] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 rounded-[24px] border border-[#E5E0F3] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(22,18,43,0.12)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#6E46F4] uppercase">
              Verified Client Feedback
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#16122B] sm:text-3xl">
              <span aria-hidden="true" className="mr-2 font-extrabold text-[#7C56F7]">
                &gt;
              </span>
              Rated {STUDIO_RATING_SUMMARY.ratingValue} / 5.0 Across Client Builds &amp; SaaS Deployments.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5B5572]">
              Verified ratings for{' '}
              <strong className="font-semibold text-[#16122B]">
                {STUDIO_RATING_SUMMARY.productName}
              </strong>{' '}
              from e-commerce leaders, service founders, and clinic operators partnering with the{' '}
              {FOUNDER_PROFILE.studioName} team.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-[#E5E0F3] bg-[#F7F5FC] px-5 py-4 text-left sm:text-right">
            <div className="flex items-center gap-2 sm:justify-end">
              <FiveStars label={STUDIO_RATING_SUMMARY.summaryLabel} />
              <span className="font-display text-2xl font-bold text-[#16122B] tabular-nums">
                {STUDIO_RATING_SUMMARY.ratingValue}
              </span>
            </div>
            <p className="mt-1 font-mono text-xs text-[#5B5572] tabular-nums">
              {STUDIO_RATING_SUMMARY.reviewCount} verified reviews · 5-star average
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[22px] border border-[#E5E0F3] bg-white p-6 shadow-[0_10px_30px_-16px_rgba(22,18,43,0.08)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <FiveStars label={`5 out of 5 stars from ${review.authorName}`} />
                  <span className="font-mono text-[11px] font-medium text-[#6E46F4]">
                    {review.projectOrProduct}
                  </span>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#433D5B] sm:text-[15px]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-3 border-t border-[#ECE8F6] pt-4">
                <div>
                  <p className="font-display text-sm font-bold text-[#16122B]">
                    {review.authorName}
                  </p>
                  <p className="text-xs text-[#5B5572]">
                    {review.authorRole}, {review.companyName}
                  </p>
                </div>
                <time
                  dateTime={review.datePublished}
                  className="font-mono text-[11px] text-[#7D7698] tabular-nums"
                >
                  {review.datePublished}
                </time>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

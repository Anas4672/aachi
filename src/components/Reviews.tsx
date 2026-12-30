import { ExternalLink, Info, Quote, Star } from 'lucide-react';
import { reviewsData } from '../data/reviews';
import { SectionHeading } from './SectionHeading';

export function Reviews() {
  const { showPublicQuotes, listingSummary, googleReviewLink, reviews } = reviewsData;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-y border-[#E8DDD0] bg-[#FFF5E9]/65 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            headingId="reviews-heading"
            eyebrow="Customer Voices"
            tamilEyebrow="வாடிக்கையாளர் கருத்துக்கள்"
            title="What Diners Say About Aachi Mess"
            description="Customer feedback snapshots provided during project setup. Confirm display permission and live Google review links with the owner before launch."
          />

          {listingSummary && (
            <div className="flex flex-col gap-1 rounded-2xl border border-[#E8DDD0] bg-[#FFFEFA] px-4 py-3 shadow-2xs">
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-bold text-[#29211D]">
                  {listingSummary.averageRating.toFixed(1)}
                </span>
                <div
                  role="img"
                  className="flex items-center gap-0.5 text-[#E7A33E]"
                  aria-label={`${listingSummary.averageRating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < Math.round(listingSummary.averageRating)
                          ? 'fill-[#E7A33E] text-[#E7A33E]'
                          : 'text-[#E8DDD0]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-[#5C514B]">
                  ({listingSummary.totalReviews} reviews)
                </span>
              </div>
              <span className="text-[11px] text-[#5C514B]">
                {listingSummary.sourceLabel}
              </span>
            </div>
          )}
        </div>

        {showPublicQuotes && reviews.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E8DDD0] bg-[#FFFEFA] p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-[#29211D]">
                        {review.reviewerName}
                      </h3>
                      {(review.reviewerBadge || review.visitContext) && (
                        <p className="text-xs text-[#5C514B]">
                          {[review.reviewerBadge, review.visitContext]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                    </div>

                    <div
                      role="img"
                      className="flex items-center gap-0.5 text-[#E7A33E]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < review.rating
                              ? 'fill-[#E7A33E] text-[#E7A33E]'
                              : 'text-[#E8DDD0]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote className="mt-3 flex gap-2.5 text-sm leading-relaxed text-[#29211D]">
                    <Quote
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B7472A]/60"
                      aria-hidden="true"
                    />
                    <p>{review.text}</p>
                  </blockquote>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8DDD0] pt-3 text-[11px] text-[#5C514B]">
                  <span>{review.relativeDate}</span>
                  {review.originalReviewUrl && (
                    <a
                      href={review.originalReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#B7472A] hover:underline"
                    >
                      <span>View Review</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[#E8DDD0] bg-[#FFFEFA] p-6 text-center text-sm text-[#5C514B]">
            Verified customer testimonials will appear here once approved by the restaurant owner.
          </div>
        )}

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E8DDD0] bg-[#FFFEFA] p-4 sm:flex-row sm:items-center">
          <p className="inline-flex items-start gap-2 text-xs text-[#5C514B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B7472A]" aria-hidden="true" />
            <span>
              {listingSummary?.snapshotDateNote ??
                'Verify customer review permissions and public Google review URL before launch.'}
            </span>
          </p>

          <a
            href={googleReviewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#E8DDD0] bg-[#FFF5E9] px-4 py-2 text-xs font-semibold text-[#29211D] transition-colors hover:border-[#B7472A] hover:text-[#B7472A]"
          >
            <span>Open Google Listing</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

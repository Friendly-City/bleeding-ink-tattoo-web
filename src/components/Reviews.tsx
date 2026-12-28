/**
 * Reviews - async Server Component showing live verified Google Business Profile
 * reviews when configured, with seamless fallback to 3 disclosed demo cards.
 *
 * Emits optional AggregateRating JSON-LD (referencing SITE_URL#business) ONLY
 * when source === "google" and rating & userRatingCount are valid positive numbers.
 * Never links to fabricated or placeholder Google review URLs.
 */

import { ArrowUpRight, Star } from "@phosphor-icons/react/dist/ssr";
import { SHOP, SITE_URL } from "@/lib/constants";
import { fetchStudioReviews } from "@/lib/reviews";

function sanitizeCopy(text: string): string {
  return text.replace(/\s*[\u2014\u2013]\s*/g, ", ");
}

export default async function Reviews() {
  const data = await fetchStudioReviews();
  const isGoogle = data.source === "google";
  const hasAggregateRating =
    isGoogle &&
    typeof data.rating === "number" &&
    Number.isFinite(data.rating) &&
    data.rating > 0 &&
    data.rating <= 5 &&
    typeof data.userRatingCount === "number" &&
    Number.isInteger(data.userRatingCount) &&
    data.userRatingCount > 0;

  const aggregateJsonLd = hasAggregateRating
    ? {
        "@context": "https://schema.org",
        "@type": ["TattooParlor", "LocalBusiness"],
        "@id": `${SITE_URL}#business`,
        name: SHOP.legal,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: Number(data.rating!.toFixed(1)),
          reviewCount: data.userRatingCount,
        },
      }
    : null;

  return (
    <div>
      {aggregateJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateJsonLd) }}
        />
      )}

      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-4xl lg:text-5xl">
            What Clients Say
          </h2>
          {!isGoogle && (
            <p
              className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-secondary"
              role="note"
              aria-label="Demo testimonials disclaimer"
            >
              Demo preview quotes shown until verified Google Business Profile reviews connect.
            </p>
          )}
        </div>

        {isGoogle ? (
          <div
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 bg-surface px-4 py-2 font-mono text-xs font-medium text-ink-primary sm:self-auto"
            aria-label="Verified Google reviews summary"
          >
            <Star size={14} weight="fill" aria-hidden="true" className="text-accent-text" />
            {hasAggregateRating ? (
              <span>
                {data.rating!.toFixed(1)} · {data.userRatingCount} Google{" "}
                {data.userRatingCount === 1 ? "review" : "reviews"}
              </span>
            ) : (
              <span>Verified Google Reviews</span>
            )}
          </div>
        ) : (
          <span className="inline-flex shrink-0 items-center self-start rounded-full border border-white/15 bg-surface px-3.5 py-1.5 font-mono text-xs text-ink-secondary sm:self-auto">
            Demo preview · Awaiting Google verification
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {data.reviews.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-surface p-6 transition-colors duration-200 hover:border-white/20"
          >
            <div>
              <div
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
                className="flex items-center gap-1"
              >
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    weight={j < review.rating ? "fill" : "regular"}
                    aria-hidden="true"
                    className={j < review.rating ? "text-accent-text" : "text-ink-muted/40"}
                  />
                ))}
              </div>

              <p className="mt-4 mb-0 line-clamp-3 text-sm leading-relaxed text-ink-primary sm:text-base">
                &ldquo;{sanitizeCopy(review.text)}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-surface-raised font-mono text-xs font-medium text-ink-primary"
                >
                  {review.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-ink-primary">{review.name}</div>
                  {review.location && (
                    <div className="text-xs text-ink-muted">{review.location}</div>
                  )}
                </div>
              </div>

              <span className="rounded-full border border-white/10 bg-surface-raised px-2.5 py-1 font-mono text-[11px] text-ink-secondary">
                {review.style}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        {data.reviewUrl ? (
          <a
            href={data.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
          >
            <span>Leave a Google review</span>
            <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
          </a>
        ) : (
          <p className="m-0 text-xs text-ink-muted">
            Verified Google review link activates once the studio profile is claimed.
          </p>
        )}
      </div>
    </div>
  );
}

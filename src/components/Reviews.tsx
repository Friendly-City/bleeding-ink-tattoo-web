/**
 * Reviews — async Server Component showing live verified Google Business Profile
 * reviews when configured, with seamless fallback to 3 disclosed demo cards.
 *
 * Emits optional AggregateRating JSON-LD (referencing SITE_URL#business) ONLY
 * when source === "google" and rating & userRatingCount are valid positive numbers.
 * Never links to fabricated or placeholder Google review URLs.
 */

import {
  ASH_GRAY,
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  GOLD,
  INK_BLACK,
  SHOP,
  SITE_URL,
} from "@/lib/constants";
import { fetchStudioReviews } from "@/lib/reviews";

const AVATAR_BG = [BLEED_RED, GOLD, ASH_GRAY];
const AVATAR_TEXT = [BONE_WHITE, INK_BLACK, BONE_WHITE];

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

      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: BLEED_RED_BRIGHT,
            margin: 0,
            marginBottom: 12,
          }}
        >
          From the chair
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px, 5vw, 56px)",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            margin: 0,
            marginBottom: 12,
          }}
        >
          What clients say
        </h2>

        {isGoogle ? (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
              justifyContent: "center",
              padding: "8px 16px",
              background: INK_BLACK,
              border: `1px solid ${GOLD}`,
              color: BONE_WHITE,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              margin: "0 auto",
            }}
            aria-label="Verified Google reviews summary"
          >
            <span style={{ color: GOLD }} aria-hidden="true">
              ★
            </span>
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
          <>
            <div
              style={{
                display: "inline-block",
                padding: "6px 14px",
                background: INK_BLACK,
                border: `2px solid ${BLEED_RED_BRIGHT}`,
                color: BLEED_RED_BRIGHT,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                margin: "0 auto 16px",
              }}
              role="note"
              aria-label="Demo testimonials disclaimer"
            >
              Demo testimonials · awaiting Google review verification
            </div>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.6,
                margin: 0,
                opacity: 0.78,
                maxWidth: 600,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Sample layout quotes shown for preview. Verified client reviews from
              Google Business Profile will replace these at launch.
            </p>
          </>
        )}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        {data.reviews.map((review, i) => (
          <article
            key={review.id}
            style={{
              background: INK_BLACK,
              border: "1px solid rgba(245, 241, 232, 0.16)",
              padding: "28px 28px 32px",
              borderLeft: `4px solid ${BLEED_RED_BRIGHT}`,
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: AVATAR_BG[i % AVATAR_BG.length],
                color: AVATAR_TEXT[i % AVATAR_TEXT.length],
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontSize: 22,
                letterSpacing: "0.05em",
                marginBottom: 16,
              }}
              aria-hidden="true"
            >
              {review.initials}
            </div>

            <div
              role="img"
              aria-label={`${review.rating} out of 5 stars`}
              style={{ display: "flex", gap: 3, marginBottom: 16 }}
            >
              {Array.from({ length: 5 }).map((_, j) => (
                <span
                  key={j}
                  style={{
                    color: j < review.rating ? GOLD : "rgba(245, 241, 232, 0.25)",
                    fontSize: 18,
                    lineHeight: 1,
                  }}
                  aria-hidden="true"
                >
                  ★
                </span>
              ))}
            </div>

            <p
              style={{
                fontSize: 15,
                lineHeight: 1.65,
                margin: 0,
                marginBottom: 16,
                color: BONE_WHITE,
                opacity: 0.9,
                fontStyle: "italic",
              }}
            >
              &ldquo;{review.text}&rdquo;
            </p>

            <div
              style={{
                paddingTop: 16,
                borderTop: "1px solid rgba(245, 241, 232, 0.14)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: BONE_WHITE,
                  }}
                >
                  {review.name}
                </div>
                {review.location && (
                  <div style={{ fontSize: 12, opacity: 0.72, color: BONE_WHITE }}>
                    {review.location}
                  </div>
                )}
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: BONE_WHITE,
                  background: BLEED_RED,
                  padding: "4px 10px",
                }}
              >
                {review.style}
              </div>
            </div>
          </article>
        ))}
      </div>

      {data.reviewUrl ? (
        <p
          style={{
            fontSize: 14,
            textAlign: "center",
            marginTop: 32,
            marginBottom: 0,
            opacity: 0.85,
          }}
        >
          Are you a client?{" "}
          <a
            href={data.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: BLEED_RED_BRIGHT, fontWeight: 700 }}
          >
            Leave a Google review →
          </a>
        </p>
      ) : (
        <p
          style={{
            fontSize: 13,
            textAlign: "center",
            marginTop: 28,
            marginBottom: 0,
            opacity: 0.7,
          }}
        >
          Verified Google reviews link activates once the studio&rsquo;s Google Business Profile is claimed.
        </p>
      )}
    </div>
  );
}

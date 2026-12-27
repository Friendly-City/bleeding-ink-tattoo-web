/**
 * Reviews — 3 clearly disclosed demonstration testimonial cards on home page.
 *
 * Replace with verified Google Business Profile reviews once claimed.
 * Never links to fabricated/placeholder Google review URLs.
 */

import { BLEED_RED, BLEED_RED_BRIGHT, BONE_WHITE, GOLD, INK_BLACK, POLICIES } from "@/lib/constants";

interface Review {
  name: string;
  initials: string;
  location?: string;
  rating: number;
  style: string;
  text: string;
}

const REVIEWS: Review[] = [
  {
    name: "Marcus T. (demo)",
    initials: "MT",
    location: "Johnstown, PA",
    rating: 5,
    style: "Coverup",
    text: "Had an old piece I needed gone — Isiah reworked it into something I'm proud to show off. Bold lines, clean saturation, looks like it was always meant to be there.",
  },
  {
    name: "Sarah K. (demo)",
    initials: "SK",
    location: "Richland",
    rating: 5,
    style: "Color Work",
    text: "Super welcoming studio right inside the Galleria. Took the time to dial in the placement and color palette before any ink went down, and made sure I was comfortable the whole session.",
  },
  {
    name: "Devon R. (demo)",
    initials: "DR",
    location: "Westmont",
    rating: 5,
    style: "Black & Grey",
    text: "Walked in for a consultation and booked my forearm piece the same week. No attitude, fair quote upfront, and healed super clean.",
  },
];

const AVATAR_BG = ["#C0382B", "#C9A84C", "#666666"];
const AVATAR_TEXT = [BONE_WHITE, INK_BLACK, BONE_WHITE];

export default function Reviews() {
  return (
    <div>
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
        <div
          style={{
            display: "inline-block",
            padding: "6px 14px",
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
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        {REVIEWS.map((review, i) => (
          <article
            key={review.initials}
            style={{
              background: "rgba(245, 241, 232, 0.04)",
              border: "1px solid rgba(245, 241, 232, 0.14)",
              padding: "28px 28px 32px",
              borderLeft: `4px solid ${BLEED_RED_BRIGHT}`,
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: AVATAR_BG[i],
                color: AVATAR_TEXT[i],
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
                opacity: 0.88,
                fontStyle: "italic",
              }}
            >
              &ldquo;{review.text}&rdquo;
            </p>

            <div
              style={{
                paddingTop: 16,
                borderTop: "1px solid rgba(245, 241, 232, 0.12)",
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
                  <div style={{ fontSize: 12, opacity: 0.7, color: BONE_WHITE }}>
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

      {POLICIES.googleReviewUrl ? (
        <p
          style={{
            fontSize: 14,
            textAlign: "center",
            marginTop: 32,
            marginBottom: 0,
            opacity: 0.8,
          }}
        >
          Are you a client?{" "}
          <a
            href={POLICIES.googleReviewUrl}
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
            opacity: 0.65,
          }}
        >
          Verified Google reviews link activates once the studio&rsquo;s Google Business Profile is claimed.
        </p>
      )}
    </div>
  );
}

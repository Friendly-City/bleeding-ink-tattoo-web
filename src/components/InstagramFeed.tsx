/**
 * InstagramFeed — displays latest @ibleedink_600 posts on the home page.
 *
 * Uses src/lib/instagram.ts: automatically switches to live posts when
 * BEHOLD_FEED_URL or INSTAGRAM_ACCESS_TOKEN is configured (zero cookies,
 * zero scraping), and falls back cleanly to verified local portfolio posts.
 */

import { BONE_WHITE, BLEED_RED_BRIGHT, INK_BLACK, SHOP } from "@/lib/constants";
import { fetchInstagramPosts } from "@/lib/instagram";

export default async function InstagramFeed() {
  const { posts } = await fetchInstagramPosts(6);

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4vw, 36px)",
            textTransform: "uppercase",
            letterSpacing: "-0.01em",
            margin: 0,
            color: BONE_WHITE,
          }}
        >
          Follow {SHOP.social.instagramHandle}
        </h2>
        <a
          href={SHOP.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary-dark"
          style={{
            padding: "8px 16px",
            fontSize: 13,
          }}
        >
          Open Instagram →
        </a>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 4,
        }}
      >
        {posts.map((post) => (
          <a
            key={post.id}
            href={post.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ig-card"
            style={{
              position: "relative",
              aspectRatio: "1 / 1",
              background: INK_BLACK,
              display: "block",
              textDecoration: "none",
              overflow: "hidden",
              border: "1px solid rgba(245, 241, 232, 0.12)",
            }}
            aria-label={`Instagram post: ${post.caption}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.caption}
              width={900}
              height={900}
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
              loading="lazy"
              decoding="async"
            />

            <div
              className="ig-hover-overlay"
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.45) 60%, transparent 100%)",
                opacity: 0,
                transition: "opacity 0.2s ease",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: 12,
              }}
            >
              <p
                style={{
                  fontSize: 13,
                  color: BONE_WHITE,
                  margin: 0,
                  marginBottom: 4,
                  lineHeight: 1.3,
                  fontWeight: 500,
                }}
              >
                {post.caption}
              </p>
              <div
                style={{
                  fontSize: 11,
                  color: BLEED_RED_BRIGHT,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  fontWeight: 700,
                }}
              >
                {post.style}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

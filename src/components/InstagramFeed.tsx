/**
 * InstagramFeed — verified @ibleedink_600 posts displayed on the home page.
 * Each card links directly to the actual Instagram reel/post URL.
 */

import { BONE_WHITE, BLEED_RED_BRIGHT, INK_BLACK, SHOP, STUDIO_IMAGE } from "@/lib/constants";

interface RealPost {
  image: string;
  caption: string;
  style: string;
  href: string;
}

const POSTS: RealPost[] = [
  {
    image: "/images/portfolio/isiah/nosferatu-forearm.jpg",
    caption: "Black-and-grey Nosferatu forearm portrait",
    style: "Black & Grey",
    href: "https://www.instagram.com/reel/DbwCcvsJfMp/",
  },
  {
    image: STUDIO_IMAGE,
    caption: "Behind the chair inside Bleeding Ink at the Johnstown Galleria",
    style: "The Studio",
    href: "https://www.instagram.com/reel/Db4ouQDh_mB/",
  },
  {
    image: "/images/portfolio/isiah/mummies-upper-arm.jpg",
    caption: "See No Evil mummies upper-arm composition",
    style: "Black & Grey",
    href: "https://www.instagram.com/reel/Dbwo6UrxaMd/",
  },
  {
    image: "/images/portfolio/isiah/rosary-lilies-forearm.jpg",
    caption: "Lilies with pink rosary beads on the forearm",
    style: "Color",
    href: "https://www.instagram.com/reel/DboD1JlRD1X/",
  },
  {
    image: "/images/portfolio/isiah/roses-forearm.jpg",
    caption: "Crimson roses and heart vine forearm work",
    style: "Color",
    href: "https://www.instagram.com/reel/DbxUqMCxU5l/",
  },
  {
    image: "/images/portfolio/isiah/bats-forearm.jpg",
    caption: "Night flight bats blackwork forearm piece",
    style: "Blackwork",
    href: "https://www.instagram.com/reel/DcKnY34x1qH/",
  },
];

export default function InstagramFeed() {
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
        {POSTS.map((post) => (
          <a
            key={post.href}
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

            {/* Hover / focus overlay (styled once via .ig-card in globals.css) */}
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

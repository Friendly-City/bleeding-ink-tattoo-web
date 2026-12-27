/**
 * About — /about
 *
 * Shop story, artists, studio photo, and core commitments.
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ARTISTS } from "@/data/artists";
import {
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  INK_BLACK,
  OG_IMAGE,
  POLICIES,
  SHOP,
  STUDIO_IMAGE,
} from "@/lib/constants";

export const metadata = buildMetadata({
  title: "About",
  description: `About ${SHOP.name} — custom tattoo studio inside the ${SHOP.address.mall}. Walk-ins welcome, free consultations, coverups our specialty. Owner & lead artist Isiah Jackson, apprentice artist Courtney Fetzer.`,
  path: "/about",
  image: OG_IMAGE,
  keywords: [
    "about bleeding ink johnstown",
    "tattoo shop johnstown pa",
    "isiah jackson tattoo artist",
  ],
});

export default function AboutPage() {
  return (
    <>
      <Hero
        variant="compact"
        eyebrow="About"
        headline="THE SHOP"
        tagline="Small studio, hands-on artists, one standard — every piece leaves the chair with our name on it."
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      {/* Story + real studio photo */}
      <section style={{ padding: "56px 24px 80px" }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 48,
            alignItems: "center",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 40px)",
                textTransform: "uppercase",
                color: BONE_WHITE,
                margin: 0,
                marginBottom: 24,
                letterSpacing: "-0.01em",
              }}
            >
              Our story
            </h2>
            <div style={{ fontSize: 17, lineHeight: 1.7, color: BONE_WHITE, opacity: 0.88 }}>
              <p style={{ margin: 0, marginBottom: 20 }}>
                {SHOP.legal} operates inside the {SHOP.address.mall} in {SHOP.address.city}, {SHOP.address.state}.
                Led by owner and lead artist {SHOP.owner}, we built a focused, welcoming studio where custom artwork,
                coverups, and bold color work come first.
              </p>
              <p style={{ margin: 0, marginBottom: 20 }}>
                Whether you&rsquo;re walking in with a rough concept or booking a larger multi-hour session, every piece
                starts with a real, pressure-free conversation about placement, longevity, and budget. We take coverups
                seriously and tell you straight up what will heal cleanly.
              </p>
              <p style={{ margin: 0 }}>
                Appointments are preferred so we can prep your stencil right, and walk-ins are always welcome during shop
                hours for consultations and smaller pieces. If you want custom ink you&rsquo;ll still love years from now,
                come talk to us.
              </p>
            </div>
          </div>

          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STUDIO_IMAGE}
              alt="Isiah Jackson inside the Bleeding Ink studio at the Johnstown Galleria"
              width={960}
              height={720}
              loading="lazy"
              decoding="async"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                border: `2px solid ${BLEED_RED}`,
              }}
            />
          </div>
        </div>
      </section>

      {/* The team */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 40px)",
              textTransform: "uppercase",
              margin: 0,
              marginBottom: 16,
              letterSpacing: "-0.01em",
            }}
          >
            The team
          </h2>
          <p style={{ fontSize: 16, opacity: 0.78, maxWidth: 720, margin: 0, marginBottom: 40 }}>
            Two artists, one studio. Different perspectives, same commitment to the work.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40 }}>
            {ARTISTS.map((artist) => (
              <article key={artist.slug}>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 32,
                    textTransform: "uppercase",
                    margin: 0,
                    marginBottom: 4,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {artist.name}
                </h3>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: BLEED_RED,
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    marginBottom: 16,
                  }}
                >
                  {artist.role}
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.7, opacity: 0.85, margin: 0, marginBottom: 16 }}>
                  {artist.bio}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                    fontSize: 12,
                    opacity: 0.8,
                  }}
                >
                  {artist.specialties.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      style={{
                        padding: "4px 10px",
                        border: "1px solid rgba(10,10,10,0.2)",
                      }}
                    >
                      {s.replace("-", " ")}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 40, textAlign: "center" }}>
            <Link href="/artists" className="btn-primary">
              See full artist pages
            </Link>
          </div>
        </div>
      </section>

      {/* What we stand for */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 40px)",
              textTransform: "uppercase",
              color: BONE_WHITE,
              margin: 0,
              marginBottom: 24,
              letterSpacing: "-0.01em",
            }}
          >
            What we stand for
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32, marginTop: 32 }}>
            <Pillar
              title="Walk-ins always welcome"
              body="We don't gatekeep custom work. Walk in for a consultation, walk in for a small piece, or stop by to ask a question. The door is open Tuesday through Saturday."
            />
            <Pillar
              title="Free consultations"
              body="Every custom piece starts with an honest conversation — what you want, where it goes, and what it will cost. In person, by phone, or via our booking form."
            />
            <Pillar
              title="Honest pricing"
              body={POLICIES.pricingPosture}
            />
            <Pillar
              title={`Touch-ups within ${POLICIES.touchUpWindow}`}
              body={`Included free within ${POLICIES.touchUpWindow} of your session if healed ink needs a quick refresh (following aftercare guidelines).`}
            />
            <Pillar
              title="Clean + safe always"
              body="Single-use needles, strict barrier hygiene, and hospital-grade sterilization standards. You should never have to wonder about cleanliness — it's our baseline."
            />
            <Pillar
              title="Coverups our specialty"
              body="If you have an old tattoo you're ready to move past, we'll design something fresh that conceals it cleanly and tell you upfront what's realistic."
            />
          </div>
        </div>
      </section>

      {/* Location + CTA */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "60px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 40px)",
              textTransform: "uppercase",
              margin: 0,
              marginBottom: 16,
              letterSpacing: "-0.01em",
            }}
          >
            Come see us
          </h2>
          <p style={{ fontSize: 16, opacity: 0.82, margin: 0, marginBottom: 24, lineHeight: 1.6 }}>
            Inside the {SHOP.address.mall}, {SHOP.address.street}, {SHOP.address.city}, {SHOP.address.state} {SHOP.address.zip}.
            Walk-ins welcome, or book ahead for guaranteed chair time.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">
              Get directions + hours
            </Link>
            <Link href="/book" className="btn-secondary">
              Book a session
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Pillar({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3
        style={{
          color: BLEED_RED_BRIGHT,
          fontSize: 15,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          margin: 0,
          marginBottom: 8,
          fontFamily: "var(--font-display)",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          color: BONE_WHITE,
          opacity: 0.84,
          fontSize: 15,
          lineHeight: 1.7,
          margin: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}

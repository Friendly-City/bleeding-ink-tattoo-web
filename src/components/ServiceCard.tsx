/**
 * ServiceCard — service tile for home and /services.
 */

import Link from "next/link";
import { BLEED_RED, BONE_WHITE, INK_BLACK } from "@/lib/constants";
import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const ctaLabel =
    service.slug === "consultations" ? "Book free consultation →" : "Book a consultation →";

  return (
    <div
      style={{
        background: BONE_WHITE,
        color: INK_BLACK,
        display: "flex",
        flexDirection: "column",
        border: "1px solid rgba(10, 10, 10, 0.08)",
        overflow: "hidden",
      }}
    >
      {service.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={service.image}
          alt={
            service.imageAlt ??
            (service.slug === "consultations"
              ? "Isiah Jackson inside the Bleeding Ink studio at Johnstown Galleria"
              : `${service.name} by Bleeding Ink Tattooing`)
          }
          width={512}
          height={512}
          loading="lazy"
          decoding="async"
          style={{
            display: "block",
            width: "100%",
            height: 220,
            objectFit: "cover",
            objectPosition: service.slug === "consultations" ? "center 20%" : "center",
            background: BONE_WHITE,
          }}
        />
      )}
      <div style={{ padding: 32, display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 28,
            textTransform: "uppercase",
            letterSpacing: "-0.01em",
            margin: 0,
            lineHeight: 1,
          }}
        >
          {service.name}
        </h3>
        <p style={{ fontSize: 15, lineHeight: 1.6, margin: 0, opacity: 0.85 }}>
          {service.longDescription ?? service.shortDescription}
        </p>

        {/* Price + duration meta */}
        {(service.startingPrice || service.duration) && (
          <dl
            style={{
              display: "flex",
              gap: 24,
              margin: 0,
              paddingTop: 12,
              borderTop: "1px solid rgba(10, 10, 10, 0.08)",
              fontSize: 13,
            }}
          >
            {service.startingPrice && (
              <div>
                <dt
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    opacity: 0.65,
                    marginBottom: 4,
                  }}
                >
                  Starting at
                </dt>
                <dd
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-display)",
                    fontSize: 20,
                    lineHeight: 1,
                    color: BLEED_RED,
                  }}
                >
                  {service.startingPrice}
                </dd>
              </div>
            )}
            {service.duration && (
              <div>
                <dt
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    opacity: 0.65,
                    marginBottom: 4,
                  }}
                >
                  Duration
                </dt>
                <dd style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{service.duration}</dd>
              </div>
            )}
          </dl>
        )}

        <div style={{ marginTop: "auto" }}>
          <Link
            href={`/book?service=${service.slug}`}
            style={{
              fontSize: 13,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: BLEED_RED,
              textDecoration: "none",
            }}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}

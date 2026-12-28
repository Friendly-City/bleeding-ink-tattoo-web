/**
 * ServiceCard - Obsidian Atelier service tile for /services.
 */

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cleanPunctuation } from "@/lib/utils";
import type { Service } from "@/types";
import OptimizedPhoto from "./OptimizedPhoto";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const ctaLabel =
    service.slug === "consultations"
      ? "Book free consultation"
      : "Book a consultation";
  const description = cleanPunctuation(
    service.longDescription ?? service.shortDescription
  );

  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface text-ink-primary transition-colors duration-200 hover:border-white/25">
      {service.image && (
        <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-surface-raised">
          <OptimizedPhoto
            src={service.image}
            alt={
              service.imageAlt ??
              (service.slug === "consultations"
                ? "Isiah Jackson inside the Bleeding Ink studio at Johnstown Galleria"
                : `${service.name} by Bleeding Ink Tattooing`)
            }
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
            className={`block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
              service.slug === "consultations" ? "object-[center_20%]" : "object-center"
            }`}
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <h3 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] leading-tight text-ink-primary">
          {service.name}
        </h3>
        <p className="m-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {description}
        </p>

        {(service.startingPrice || service.duration) && (
          <dl className="m-0 mt-auto grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
            {service.startingPrice && (
              <div>
                <dt className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Starting at
                </dt>
                <dd className="m-0 font-mono text-lg font-semibold leading-tight text-ink-primary">
                  {service.startingPrice}
                </dd>
              </div>
            )}
            {service.duration && (
              <div>
                <dt className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Duration
                </dt>
                <dd className="m-0 font-mono text-sm font-medium leading-tight text-ink-secondary">
                  {cleanPunctuation(service.duration)}
                </dd>
              </div>
            )}
          </dl>
        )}

        <div className="pt-2">
          <Link
            href={`/book?service=${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
          >
            <span>{ctaLabel}</span>
            <ArrowRight size={16} weight="regular" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

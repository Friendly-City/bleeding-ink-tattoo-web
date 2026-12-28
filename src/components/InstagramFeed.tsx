/**
 * InstagramFeed - displays latest @ibleedink_600 posts on the home page.
 *
 * Uses src/lib/instagram.ts: automatically switches to live posts when
 * BEHOLD_FEED_URL or INSTAGRAM_ACCESS_TOKEN is configured (zero cookies,
 * zero scraping), and falls back cleanly to verified local portfolio posts.
 */

import { ArrowUpRight, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import { SHOP } from "@/lib/constants";
import { fetchInstagramPosts } from "@/lib/instagram";
import OptimizedPhoto from "@/components/OptimizedPhoto";

function sanitizeCaption(text: string): string {
  return text.replace(/\s*[\u2014\u2013]\s*/g, ", ");
}

export default async function InstagramFeed() {
  const { posts } = await fetchInstagramPosts(6);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-4xl lg:text-5xl">
            From {SHOP.social.instagramHandle}
          </h2>
          <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
            Recent sessions, healed pieces, and walk-in openings straight from the studio floor.
          </p>
        </div>

        <a
          href={SHOP.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary shrink-0 self-start sm:self-auto"
        >
          <InstagramLogo size={17} weight="regular" aria-hidden="true" />
          <span>{SHOP.social.instagramHandle}</span>
          <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {posts.map((post) => {
          const caption = sanitizeCaption(post.caption);
          return (
            <a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square overflow-hidden rounded-2xl border border-white/10 bg-surface"
              aria-label={`Instagram post: ${caption}`}
            >
              <OptimizedPhoto
                src={post.image}
                alt={caption}
                width={600}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />

              <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-canvas/95 via-canvas/45 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <p className="m-0 line-clamp-2 text-xs font-medium leading-snug text-ink-primary">
                  {caption}
                </p>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-accent-text">
                  {post.style}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

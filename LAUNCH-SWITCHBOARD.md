# Bleeding Ink — Post-Sale Launch Switchboard

Every third-party integration in `bleedinginktattoo.com` is **env-gated**. Unset variables fall back cleanly to safe demo/static mode with zero dead buttons, zero broken embeds, and zero third-party cookies.

> **3 Variable Lifecycles (Cloudflare Workers OpenNext):**
> 1. **Instant runtime secrets (`wrangler secret put`, no rebuild needed):** Read dynamically by Server Actions on every `POST`.
> 2. **Build-time client flags (`NEXT_PUBLIC_*`):** Inlined into the client bundle during `npm run build:cf`. Set in your build environment / CI before running `npm run deploy:cf`.
> 3. **Home-page feeds (`BEHOLD_FEED_URL`, `INSTAGRAM_ACCESS_TOKEN`, `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`):** Under the default static `open-next.config.ts` (`defineCloudflareConfig({})`), `/` is **statically prerendered at build time** for instant edge TTFB and zero per-visitor API charges — so set these in your **build environment** and run `npm run deploy:cf` to populate live feeds.

---

## Environment Variable Matrix

| Feature | Variable(s) | Lifecycle | Safe fallback when unset |
| --- | --- | --- | --- |
| Contact & Consultation Email (`/contact`, `/book`) | `RESEND_API_KEY`, `RESEND_TO_EMAIL`, `RESEND_FROM_EMAIL` (`CONTACT_TO_EMAIL` legacy fallback) | Instant runtime secret (`POST`) | Records non-PII submission metadata; shows confirmation UI |
| Turnstile Server Verification (`/contact`, `/book`) | `TURNSTILE_SECRET`, `TURNSTILE_HOSTNAMES` | Instant runtime secret (`POST`) | Disabled (`mode: "disabled"`); honeypot still active |
| Turnstile Widget Site Key (`/contact`, `/book`) | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Build-time client flag | Renders `null` (widget omitted) |
| Direct "Leave a Google Review" Link | `NEXT_PUBLIC_GOOGLE_REVIEW_URL` | Build-time client flag | Falls back to `POLICIES.googleReviewUrl` → Place ID URL → hidden |
| Analytics (choose ONE) | `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` **or** `NEXT_PUBLIC_CF_BEACON_TOKEN` | Build-time client flag | Renders `null` (zero analytics scripts loaded) |
| GlossGenius Booking Embed (`/book`) | `NEXT_PUBLIC_GLOSSGENIUS_URL` | Build-time client flag | Shows free consultation form with no dead embed |
| Online E-Gift Card Checkout (`/gift-cards`) | `NEXT_PUBLIC_GIFT_CARD_URL` (HTTPS allowlist: `squareup.com`, `square.site`, `glossgenius.com`, `buy.stripe.com`, `checkout.stripe.com`) | Build-time client flag | Shows in-studio physical gift certificates only |
| Live Google Reviews + `AggregateRating` JSON-LD (`/`) | `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` | Home-page feed (build-time SSG) | Shows 3 clearly disclosed demo reviews (no rating schema) |
| Live Instagram Feed (`/`) | `BEHOLD_FEED_URL` **or** `INSTAGRAM_ACCESS_TOKEN` | Home-page feed (build-time SSG) | Displays verified local `@ibleedink_600` photos + reel links |

---

## Step-by-Step Cutover Commands

### 1. Instant Runtime Secrets (no rebuild required)

These are read dynamically inside `/contact` and `/book` Server Actions on every `POST`:

```bash
# Email delivery (verify bleedinginktattoo.com in Resend first)
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put RESEND_TO_EMAIL
npx wrangler secret put RESEND_FROM_EMAIL

# Cloudflare Turnstile (production hostnames ONLY — NEVER localhost or 127.0.0.1)
npx wrangler secret put TURNSTILE_SECRET
npx wrangler secret put TURNSTILE_HOSTNAMES
# Example value for TURNSTILE_HOSTNAMES:
#   bleedinginktattoo.com,www.bleedinginktattoo.com
```

### 2. Build-Time Client Flags & Home-Page Feeds (`npm run deploy:cf`)

Configure in your CI/Cloudflare build environment (or shell prior to build), then build and deploy so `NEXT_PUBLIC_*` values are inlined and `/` prerenders with live Google Reviews and Instagram feeds:

```bash
# Build-time client flags + home-page feeds (prerendered into static / under default open-next.config.ts)
NEXT_PUBLIC_TURNSTILE_SITE_KEY="<turnstile-sitekey>" \
NEXT_PUBLIC_GOOGLE_REVIEW_URL="https://search.google.com/local/writereview?placeid=<PLACE_ID>" \
NEXT_PUBLIC_PLAUSIBLE_DOMAIN="bleedinginktattoo.com" \
NEXT_PUBLIC_GLOSSGENIUS_URL="https://<studio>.glossgenius.com/services" \
NEXT_PUBLIC_GIFT_CARD_URL="https://squareup.com/gift/<merchant-code>" \
GOOGLE_PLACES_API_KEY="<places-api-key>" \
GOOGLE_PLACE_ID="<place-id>" \
BEHOLD_FEED_URL="https://feeds.behold.so/<feed-id>" \
npm run deploy:cf
```

> Use **either** `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (takes precedence) **or** `NEXT_PUBLIC_CF_BEACON_TOKEN`. Use **either** `BEHOLD_FEED_URL` **or** `INSTAGRAM_ACCESS_TOKEN`. Never commit real keys or tokens to Git.

### Optional Post-Sale Upgrade: Automatic Scheduled Feed Refresh (R2 ISR)

To refresh Google Reviews and Instagram feeds automatically on a schedule without rebuilding, add an R2 incremental cache in `open-next.config.ts` and export `revalidate` in `src/app/page.tsx` (also store the feed secrets via `wrangler secret put` so the Worker can fetch during revalidation):

```ts
// open-next.config.ts (after binding NEXT_INC_CACHE_R2_BUCKET in wrangler.jsonc)
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
export default defineCloudflareConfig({ incrementalCache: r2IncrementalCache });

// src/app/page.tsx
export const revalidate = 3600; // or 86400 for daily refresh
```

---

## Print Shop Counter Google Review QR Card

Generate a high-contrast `1200×1800` (4×6″ @ 300 DPI) printable PNG with Bleeding Ink branding:

```bash
python scripts/generate_review_qr.py \
  --url "https://search.google.com/local/writereview?placeid=<GOOGLE_PLACE_ID>" \
  --out "review-counter-card.png"
```

---

## Pre-Launch Verification Checklist

- [ ] **Resend:** Submit a test inquiry on `/contact` and a consultation with a photo on `/book`; verify receipt and attachment rendering.
- [ ] **Turnstile:** Confirm the widget renders on `/contact` and `/book`, valid submission succeeds once, and replaying or omitting `cf-turnstile-response` is rejected. Confirm `TURNSTILE_HOSTNAMES` excludes `localhost` and `127.0.0.1`.
- [ ] **Google Reviews:** Confirm the demo disclaimer disappears on `/`, real star average + review count display, "Leave a Google review" opens the correct shop listing, and page source contains `aggregateRating` inside JSON-LD.
- [ ] **Analytics:** Confirm either Plausible (`plausible.io/js/script.js`) or Cloudflare Web Analytics (`static.cloudflareinsights.com/beacon.min.js`) fires one pageview with zero cookies.
- [ ] **Gift Cards & Booking:** Confirm `/gift-cards` and `/book` links open the live HTTPS checkout/booking URLs (or stay in safe in-studio fallback mode if unset).
- [ ] **Rollback:** Delete any instant runtime secret (`npx wrangler secret delete <NAME>`) to revert Server Actions immediately, or clear build-time client flags / home-page feed env vars and re-run `npm run deploy:cf`.

# Bleeding Ink — Post-Sale Launch Switchboard

Every third-party integration in `bleedinginktattoo.com` is **env-gated**. Unset variables fall back cleanly to safe demo/static mode with zero dead buttons, zero broken embeds, and zero third-party cookies.

> **Build-time vs Runtime note (Cloudflare Workers OpenNext):**
> - Variables prefixed with `NEXT_PUBLIC_` are embedded during `npm run build:cf`. Set them in your build environment / CI before building and deploying.
> - Server-only secrets (no `NEXT_PUBLIC_` prefix) are stored at runtime with `npx wrangler secret put <NAME>`.

---

## Environment Variable Matrix

| Feature | Variable(s) | Scope | Safe fallback when unset |
| --- | --- | --- | --- |
| Contact & Consultation Email (`/contact`, `/book`) | `RESEND_API_KEY`, `RESEND_TO_EMAIL`, `RESEND_FROM_EMAIL` (`CONTACT_TO_EMAIL` legacy fallback) | Runtime secret | Records non-PII submission metadata; shows confirmation UI |
| Live Google Reviews + `AggregateRating` JSON-LD (`/`) | `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` | Runtime secret | Shows 3 clearly disclosed demo reviews (no rating schema) |
| Direct "Leave a Google Review" Link | `NEXT_PUBLIC_GOOGLE_REVIEW_URL` | Build-time public | Falls back to `POLICIES.googleReviewUrl` → Place ID URL → hidden |
| Cloudflare Turnstile Bot Protection (`/contact`, `/book`) | `TURNSTILE_SECRET`, `TURNSTILE_HOSTNAMES` (runtime) + `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (build-time) | Mixed | Disabled (`mode: "disabled"`); honeypot still active |
| Analytics (choose ONE) | `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` **or** `NEXT_PUBLIC_CF_BEACON_TOKEN` | Build-time public | Renders `null` (zero analytics scripts loaded) |
| GlossGenius Booking Embed (`/book`) | `NEXT_PUBLIC_GLOSSGENIUS_URL` | Build-time public | Shows free consultation form with no dead embed |
| Online E-Gift Card Checkout (`/gift-cards`) | `NEXT_PUBLIC_GIFT_CARD_URL` (HTTPS allowlist: `squareup.com`, `square.site`, `glossgenius.com`, `buy.stripe.com`, `checkout.stripe.com`) | Build-time public | Shows in-studio physical gift certificates only |
| Live Instagram Feed (`/`) | `BEHOLD_FEED_URL` **or** `INSTAGRAM_ACCESS_TOKEN` | Runtime secret | Displays verified local `@ibleedink_600` photos + reel links |

---

## Step-by-Step Cutover Commands

### 1. Set Runtime Secrets on Cloudflare Workers

```bash
# Email delivery (verify bleedinginktattoo.com in Resend first)
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put RESEND_TO_EMAIL
npx wrangler secret put RESEND_FROM_EMAIL

# Google Places API (New) v1 reviews
npx wrangler secret put GOOGLE_PLACES_API_KEY
npx wrangler secret put GOOGLE_PLACE_ID

# Cloudflare Turnstile (production hostnames ONLY — NEVER localhost or 127.0.0.1)
npx wrangler secret put TURNSTILE_SECRET
npx wrangler secret put TURNSTILE_HOSTNAMES
# Example value for TURNSTILE_HOSTNAMES:
#   bleedinginktattoo.com,www.bleedinginktattoo.com

# Optional live Instagram feed (set ONE)
npx wrangler secret put BEHOLD_FEED_URL
# OR:
npx wrangler secret put INSTAGRAM_ACCESS_TOKEN
```

### 2. Set Build-Time `NEXT_PUBLIC_*` Vars & Deploy

Configure in your CI/Cloudflare build environment (or shell prior to build), then rebuild and deploy:

```bash
# Optional public keys
NEXT_PUBLIC_TURNSTILE_SITE_KEY="<turnstile-sitekey>" \
NEXT_PUBLIC_GOOGLE_REVIEW_URL="https://search.google.com/local/writereview?placeid=<PLACE_ID>" \
NEXT_PUBLIC_PLAUSIBLE_DOMAIN="bleedinginktattoo.com" \
NEXT_PUBLIC_GLOSSGENIUS_URL="https://<studio>.glossgenius.com/services" \
NEXT_PUBLIC_GIFT_CARD_URL="https://squareup.com/gift/<merchant-code>" \
npm run deploy:cf
```

> Use **either** `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (takes precedence) **or** `NEXT_PUBLIC_CF_BEACON_TOKEN`. Never commit real keys or tokens to Git.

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
- [ ] **Rollback:** Delete any optional runtime secret (`npx wrangler secret delete <NAME>`) or clear its `NEXT_PUBLIC_*` var and redeploy to revert that single connector cleanly to fallback mode.

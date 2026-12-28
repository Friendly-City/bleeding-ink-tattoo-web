# Bleeding Ink Tattoo Web — Phase 3 Growth & Launch-Readiness Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship every remaining high-ROI local SEO, client utility, performance, and env-gated production connector feature so `bleeding-ink-tattoo-web` is both an unbeatable pre-sale pitch demo and a 1-env-flip production launch system.

**Architecture:** Extends the existing Next.js 16 App Router + Cloudflare Workers (OpenNext) architecture with zero new npm production dependencies. Pure domain logic lives in `src/lib/` (unit-tested with Vitest), editorial content lives in `src/data/` driven strictly by `src/lib/constants.ts`, interactive islands remain isolated client components, and all post-sale external services (Google Places Reviews, Cloudflare Turnstile, Plausible/CF Analytics, Gift Cards) activate cleanly via environment variables with zero dead placeholders when unset.

**Tech Stack:** Next.js 16.4.6 (App Router, SSG), React 19.2.4, TypeScript 5, Tailwind CSS v4 + inline `style={{}}` convention, Vitest 3.2.4, OpenNext + Wrangler (Cloudflare Workers Free tier), Python 3 + Pillow (build-time WebP + QR card generation).

**Spec:** [project-audit-and-roadmap.md](file:///C:/Users/bbask/.gemini/antigravity/brain/6899745a-ef4c-49d9-a160-3d34ac3bf3bd/project-audit-and-roadmap.md) (Phase 2.4 + Phase 3 Expansions A, B, C) and [AGENTS.md](../../../AGENTS.md).

## Global Constraints

- **Styling rule (`AGENTS.md`):** Preserve inline `style={{}}` objects in components; do not refactor existing styles to Tailwind utility classes. Use `globals.css` only for brand tokens, shared `.btn-*` / `.form-*` classes, animations, `@media print`, and responsive layout overrides.
- **Single source of truth (`src/lib/constants.ts`):** Never hardcode `$65`, `(215) 980-1386`, `https://bleedinginktattoo.com`, or policy windows (`60 days`, `18+`, `48`h, `1–2 business days`). Always import `DEPOSIT_MIN`, `DEPOSIT_POLICY`, `SHOP`, `POLICIES`, and `SITE_URL`.
- **WCAG AA contrast lock:** `BLEED_RED` (`#8B0000`) ONLY on `BONE_WHITE` (`#F5F1E8`, 8.88:1) or as solid button fill with `BONE_WHITE` text. On `INK_BLACK` (`#0A0A0A`), use `BLEED_RED_BRIGHT` (`#E63946`, 4.75:1), `GOLD` (`#C9A84C`, 8.66:1), or `BONE_WHITE`.
- **Zero new production npm dependencies:** Keep `dependencies` strictly at `next`, `react`, `react-dom` so `.open-next/worker.js` stays well under Cloudflare Workers' 3 MiB gzipped limit.
- **Next.js 16 + Cloudflare Workers rules:** Keep `"jsx": "react-jsx"`, `images: { unoptimized: true }`, `compatibility_flags: ["nodejs_compat", "global_fetch_strictly_public"]`, no `global-error.tsx`, no `<Suspense>` bailouts around primary SEO content.
- **Privacy & honesty:** Never commit secrets, cookies, or `scripts/.ig_profile/`; never fabricate live reviews, fake scarcity counters, or dead checkout links; never expose PII in logs.

## Review Focus

1. **Future or invalid dates on `/aftercare` healing tracker:** `getHealingStage("2099-01-01")` or malformed strings must never return negative days or `NaN` — future dates return a calm pre-appointment prep state, and invalid dates return `null`. (Pinned in Task 3)
2. **External URLs passed into `<OptimizedPhoto>`:** Live Instagram CDN URLs (`https://...`) from Behold.so or Meta Graph API must render directly via `<img>` without rewriting them into nonexistent `.webp` URLs. (Pinned in Task 1)
3. **Turnstile action/hostname spoofing & upstream outage:** When `TURNSTILE_SECRET` is set, replaying a `contact` token against `consultation`, submitting from an unapproved hostname (or empty `TURNSTILE_HOSTNAMES`), or hitting a `500`/timeout from Cloudflare Siteverify must fail closed (`ok: false`); when `TURNSTILE_SECRET` is unset, submissions continue unimpeded. (Pinned in Task 6)
4. **Google Places API outage or empty review payload:** If Google Places returns non-200, times out, or has zero text reviews, `fetchStudioReviews()` must return disclosed demo testimonials (`source: "demo"`) cleanly with zero unhandled throws. (Pinned in Task 6)
5. **Untrusted `NEXT_PUBLIC_GIFT_CARD_URL` values:** `isValidGiftCardUrl()` must reject `javascript:`, `http://`, arbitrary untrusted domains, and placeholder slugs so `/gift-cards` safely falls back to in-studio Galleria instructions. (Pinned in Task 5)

---

### Task 1: Build-Time WebP Image Pipeline & `<OptimizedPhoto>` Component

**Files:**
- Create: `scripts/optimize_images.py`
- Create: `src/components/OptimizedPhoto.tsx`
- Modify: `scripts/import_photos.py`
- Modify: `src/components/PortfolioCard.tsx`, `src/components/PortfolioLightbox.tsx`, `src/components/ServiceCard.tsx`, `src/components/InstagramFeed.tsx`, `src/app/page.tsx`, `src/app/artists/[slug]/page.tsx`
- Test: `tests/data-integrity.test.ts`

**Interfaces:**
- Produces:
  - `toLocalWebpPath(src: string): string | null` in `src/components/OptimizedPhoto.tsx` (returns `/images/...webp` ONLY for relative `/images/**/*.jpg|jpeg|png` paths; returns `null` for `http://`, `https://`, `.svg`, `.webp`, or data URLs)
  - `<OptimizedPhoto src alt width height style loading decoding fetchPriority className />` rendering `<picture><source srcSet={webp} type="image/webp" /><img ... /></picture>` when `toLocalWebpPath(src)` is non-null, otherwise plain `<img>`

- [ ] **Step 1: Write failing tests in `tests/data-integrity.test.ts`**

Add two tests:
1. Verify `toLocalWebpPath("/images/portfolio/isiah/leopard-sleeve.jpg")` returns `"/images/portfolio/isiah/leopard-sleeve.webp"`, while `"https://cdn.behold.pictures/a.jpg"` and `"/images/foo.webp"` return `null` (pins Review Focus #2).
2. Assert every local `.jpg` in `PORTFOLIO`, `SERVICES`, `ARTISTS`, and `FALLBACK_INSTAGRAM_POSTS` has its `.webp` companion file on disk under `public/`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/data-integrity.test.ts`
Expected: FAIL (missing `OptimizedPhoto` module and missing `.webp` files on disk).

- [ ] **Step 3: Create `scripts/optimize_images.py` and generate `.webp` companions**

Use Python Pillow (`ImageOps.exif_transpose`, convert to RGB, save `.webp` with `quality=82, method=6` alongside each `.jpg` in `public/images/portfolio/`, printing before/after KB savings). Also update `scripts/import_photos.py` so every newly imported tattoo saves both `.jpg` and `.webp`. Run `python scripts/optimize_images.py`.

- [ ] **Step 4: Implement `src/components/OptimizedPhoto.tsx` and wire across image consumers**

Replace raw `<img>` tags for studio/tattoo photos in `PortfolioCard.tsx`, `PortfolioLightbox.tsx`, `ServiceCard.tsx`, `InstagramFeed.tsx`, `src/app/page.tsx`, and `src/app/artists/[slug]/page.tsx` with `<OptimizedPhoto />` while preserving exact inline `style`, `width`, `height`, `alt`, and `loading` props.

- [ ] **Step 5: Run verification & commit**

Run: `npm run typecheck && npm run lint && npx vitest run tests/data-integrity.test.ts`
Expected: PASS (all tests green, 0 lint/type errors).
Commit: `perf(media): add build-time WebP pipeline and OptimizedPhoto picture component`

---

### Task 2: Dedicated `/coverups` Local-SEO Landing Page & Interactive Readiness Checker

**Files:**
- Create: `src/lib/coverup.ts`
- Create: `src/components/CoverupReadinessChecker.tsx`
- Create: `src/app/coverups/page.tsx`
- Modify: `src/app/sitemap.ts`, `src/components/Footer.tsx`, `src/app/services/page.tsx`
- Test: `tests/coverup.test.ts`

**Interfaces:**
- Consumes: `PORTFOLIO` (`src/data/portfolio.ts`), `PortfolioCard`, `Hero`, `Breadcrumbs`, `SectionHeading`, `SHOP`, `DEPOSIT_MIN`, `POLICIES`, `SITE_URL`, `buildMetadata`.
- Produces:
  - `CoverupAnswers = { inkDensity: "light" | "medium" | "heavy-black"; openToLarger: boolean; styleGoal: "black-grey" | "color" | "unsure"; hadLaser: boolean }`
  - `CoverupAssessment = { verdict: "strong-candidate" | "consult-recommended" | "laser-may-help"; headline: string; summary: string; checklist: string[]; bookHref: string }`
  - `evaluateCoverupReadiness(answers: CoverupAnswers): CoverupAssessment` in `src/lib/coverup.ts`

- [ ] **Step 1: Write failing tests in `tests/coverup.test.ts`**

Test:
1. Light/medium ink + `openToLarger: true` returns `verdict: "strong-candidate"` and `bookHref` starting with `"/book?service=coverups"`.
2. `inkDensity: "heavy-black"` + `hadLaser: false` + `openToLarger: false` returns `verdict: "laser-may-help"` with honest laser-lightening guidance in `checklist`.
3. `bookHref` always preserves `service=coverups` so `/book` auto-checks `"Is this a coverup?"`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/coverup.test.ts`
Expected: FAIL (`Cannot find module '@/lib/coverup'`).

- [ ] **Step 3: Implement `src/lib/coverup.ts`, `src/components/CoverupReadinessChecker.tsx`, and `src/app/coverups/page.tsx`**

- `/coverups` includes: compact `Hero`, `Breadcrumbs`, verified Isiah coverup gallery (`PORTFOLIO.filter(p => p.style === "Coverup")` — `Hellraiser Coverup Sleeve` & `Skull Hand Rework`), interactive `CoverupReadinessChecker`, 4-pillar realistic coverup process (Scale 2–3×, Tone & Density, Flow With Old Lines, Honest Laser Call), coverup-specific FAQ + `FAQPage` JSON-LD, and bottom booking CTA.
- Add `/coverups` to `src/app/sitemap.ts` (`priority: 0.85`), `Footer.tsx` `QUICK_LINKS`, and a contextual link inside `/services`.

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npx vitest run tests/coverup.test.ts tests/data-integrity.test.ts`
Expected: PASS.
Commit: `feat(seo): add dedicated /coverups landing page and interactive readiness checker`

---

### Task 3: Interactive `/aftercare` Healing Stage Tracker & 1-Page Print Care Sheet

**Files:**
- Create: `src/lib/aftercare.ts`
- Create: `src/components/AftercareTracker.tsx`
- Modify: `src/app/aftercare/page.tsx`, `src/app/globals.css`
- Test: `tests/aftercare.test.ts`

**Interfaces:**
- Consumes: `SHOP`, `POLICIES`, `BLEED_RED`, `BLEED_RED_BRIGHT`, `BONE_WHITE`, `GOLD`, `INK_BLACK`.
- Produces:
  - `HealingStage = { stageId: "upcoming" | "day-0" | "days-1-3" | "days-4-14" | "days-15-30" | "settled"; daysSince: number; label: string; anchorId: string; headline: string; todayFocus: string[]; cautions: string[] }`
  - `getHealingStage(tattooDateIso: string, todayIso?: string): HealingStage | null` in `src/lib/aftercare.ts`

- [ ] **Step 1: Write failing tests in `tests/aftercare.test.ts`**

Test:
1. Same day (`daysSince: 0`) → `stageId: "day-0"`, `anchorId: "first-24"`.
2. Day 2 → `stageId: "days-1-3"`, `anchorId: "week-one"`.
3. Day 7 → `stageId: "days-4-14"`, `anchorId: "weeks-two-three"`, includes no-picking & no-swimming cautions.
4. Day 21 → `stageId: "days-15-30"`, `anchorId: "timeline"`.
5. Day 45 → `stageId: "settled"`, `anchorId: "timeline"`, mentions `POLICIES.touchUpWindow` (`60 days`) touch-up assessment window.
6. Future date (`"2099-01-01"`) → `stageId: "upcoming"`, `daysSince: 0`, prep checklist; invalid date (`"not-a-date"`) → `null` (pins Review Focus #1).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/aftercare.test.ts`
Expected: FAIL (`Cannot find module '@/lib/aftercare'`).

- [ ] **Step 3: Implement `src/lib/aftercare.ts`, `src/components/AftercareTracker.tsx`, print stylesheet, and mount on `/aftercare`**

- Parse `YYYY-MM-DD` strictly as UTC midnight dates (avoiding local timezone off-by-one drift).
- `AftercareTracker` offers an `<input type="date">` + quick-tap pills (`Today`, `3 days ago`, `1 week ago`, `3 weeks ago`), displays the active healing stage card with a jump link to `#${stage.anchorId}`, and includes a **"Print / Save Care Sheet"** button calling `window.print()`.
- Add `@media print` rules in `src/app/globals.css` hiding `header`, `footer`, `.mobile-sticky-cta`, `.no-print`, forcing black text on white background with compact padding so the care guide prints cleanly.

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npx vitest run tests/aftercare.test.ts`
Expected: PASS.
Commit: `feat(aftercare): add interactive healing stage tracker and printable care sheet`

---

### Task 4: Local SEO `/guides` Hub & 3 Evergreen Johnstown Tattoo Articles

**Files:**
- Create: `src/data/guides.ts`
- Create: `src/app/guides/page.tsx`
- Create: `src/app/guides/[slug]/page.tsx`
- Modify: `src/app/sitemap.ts`, `src/components/Footer.tsx`, `tests/data-integrity.test.ts`

**Interfaces:**
- Consumes: `SHOP`, `DEPOSIT_MIN`, `DEPOSIT_POLICY`, `POLICIES`, `SITE_URL`, `OG_IMAGE`, `buildMetadata`, `Hero`, `Breadcrumbs`, `TocList`.
- Produces:
  - `GuideArticle` interface + `GUIDES: GuideArticle[]` + `getGuide(slug: string): GuideArticle | undefined` in `src/data/guides.ts`
  - Static routes `/guides`, `/guides/first-tattoo-johnstown`, `/guides/coverup-tattoo-guide`, `/guides/tattoo-pricing-explained`

- [ ] **Step 1: Add failing integrity test in `tests/data-integrity.test.ts`**

Assert `GUIDES.length >= 3`, unique slugs, every guide has >= 3 sections, and `sitemap()` includes `/guides` and every `/guides/${g.slug}` URL with raster `.png` OG image.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/data-integrity.test.ts`
Expected: FAIL (`Cannot find module '@/data/guides'`).

- [ ] **Step 3: Author `src/data/guides.ts`, `/guides`, `/guides/[slug]`, and register in `sitemap.ts` & `Footer.tsx`**

- Write 3 locally grounded, honest articles referencing Johnstown / Cambria County, Galleria walk-in consults, `formatUSD(DEPOSIT_MIN)` deposits, `POLICIES.minAge`, `POLICIES.touchUpWindow`, and `POLICIES.rescheduleNoticeHours`.
- Emit `Article` JSON-LD on `/guides/[slug]` linking `author` and `publisher` to `${SITE_URL}#business`.
- Add `/guides` to `Footer.tsx` `QUICK_LINKS`.

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npx vitest run tests/data-integrity.test.ts`
Expected: PASS.
Commit: `feat(seo): add /guides hub and 3 local Johnstown tattoo guides`

---

### Task 5: Walk-In `/flash` & `/gift-cards` Conversion Pages

**Files:**
- Create: `src/lib/gift-cards.ts`
- Create: `src/app/flash/page.tsx`
- Create: `src/app/gift-cards/page.tsx`
- Modify: `src/app/sitemap.ts`, `src/components/Footer.tsx`, `.env.example`
- Test: `tests/integrations.test.ts`

**Interfaces:**
- Consumes: `OpenStatusBadge`, `PORTFOLIO`, `PortfolioCard`, `SHOP`, `DEPOSIT_MIN`, `POLICIES`, `Hero`, `Breadcrumbs`, `buildMetadata`.
- Produces:
  - `isValidGiftCardUrl(raw: string | undefined): raw is string` in `src/lib/gift-cards.ts` (allows HTTPS URLs on `squareup.com`, `square.site`, `glossgenius.com`, `buy.stripe.com`, `checkout.stripe.com`; rejects HTTP, `javascript:`, unknown domains, and placeholder slugs like `your-studio` / `example`).

- [ ] **Step 1: Write failing tests in `tests/integrations.test.ts` for `isValidGiftCardUrl`**

Pin valid Square/GlossGenius/Stripe HTTPS gift card URLs and reject `javascript:alert(1)`, `http://`, `https://evil.example.com`, and `https://squareup.com/gift/your-studio-slug` (pins Review Focus #5).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/integrations.test.ts`
Expected: FAIL (`Cannot find module '@/lib/gift-cards'`).

- [ ] **Step 3: Implement `src/lib/gift-cards.ts`, `/flash`, `/gift-cards`, and register in `sitemap.ts`, `Footer.tsx`, `.env.example`**

- `/flash`: Live `OpenStatusBadge`, clear walk-in expectations (Tue–Sat 11 AM–7 PM at Johnstown Galleria, first-come small/medium pieces, free consultations, 18+ valid photo ID), quick-reference walk-in size & starting-range cards (no fabricated flash slot counts), small/fine-line/blackwork real portfolio examples (`sleeping-cat-fineline`, `swallow-neck`, `memorial-paw-dotwork`, `bats-forearm`), and direct tap-to-call + `/book` CTAs.
- `/gift-cards`: Clear in-studio physical gift certificate details (any dollar amount from `formatUSD(DEPOSIT_MIN)` up, usable toward deposits or full pieces, never expires, pick up Tue–Sat at the Galleria) + env-gated online e-gift button when `isValidGiftCardUrl(process.env.NEXT_PUBLIC_GIFT_CARD_URL)` passes.

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npx vitest run tests/integrations.test.ts tests/data-integrity.test.ts`
Expected: PASS.
Commit: `feat(conversion): add /flash walk-in hub and env-gated /gift-cards page`

---

### Task 6: Env-Gated Production Connectors (Live Google Reviews, Cloudflare Turnstile, Analytics, Counter QR Generator & Launch Switchboard)

**Files:**
- Create: `src/lib/reviews.ts`
- Create: `src/lib/turnstile.ts`
- Create: `src/components/TurnstileField.tsx`
- Create: `src/components/Analytics.tsx`
- Create: `scripts/generate_review_qr.py`
- Create: `LAUNCH-SWITCHBOARD.md`
- Modify: `src/components/Reviews.tsx`, `src/app/layout.tsx`, `src/app/contact/actions.ts`, `src/app/book/actions.ts`, `src/app/contact/ContactForm.tsx`, `src/app/book/ConsultationForm.tsx`, `.env.example`
- Test: `tests/integrations.test.ts`, `tests/actions.test.ts`

**Interfaces:**
- Consumes: `readServerEnv` (`src/lib/email.ts`), `POLICIES`, `SHOP`.
- Produces:
  - `StudioReview`, `StudioReviewsPayload = { source: "google" | "demo"; rating?: number; userRatingCount?: number; reviewUrl: string; reviews: StudioReview[] }`
  - `fetchStudioReviews(): Promise<StudioReviewsPayload>` in `src/lib/reviews.ts`
  - `verifyTurnstileToken(params: { token: string; expectedAction: "contact" | "consultation"; clientIp?: string }): Promise<{ ok: boolean; mode: "disabled" | "verified" | "rejected"; error?: string }>` in `src/lib/turnstile.ts`
  - `<TurnstileField action="contact" | "consultation" resetNonce={number} />` in `src/components/TurnstileField.tsx`
  - `<Analytics />` in `src/components/Analytics.tsx`

- [ ] **Step 1: Write failing tests in `tests/integrations.test.ts`**

Pin:
1. `fetchStudioReviews()` returns `source: "demo"` with 3 disclosed demo reviews and zero network calls when `GOOGLE_PLACES_API_KEY`/`GOOGLE_PLACE_ID` are unset.
2. `fetchStudioReviews()` normalizes live Google Places API v1 JSON (`rating`, `userRatingCount`, `reviews[].text.text`, `authorAttribution.displayName`) into `source: "google"` with `reviewUrl` built from `placeId`.
3. `fetchStudioReviews()` falls back cleanly to `source: "demo"` on HTTP 500, timeout, or empty reviews array (pins Review Focus #4).
4. `verifyTurnstileToken()` returns `{ ok: true, mode: "disabled" }` when `TURNSTILE_SECRET` is unset.
5. When `TURNSTILE_SECRET` + `TURNSTILE_HOSTNAMES="bleedinginktattoo.com"` are set:
   - Accepts valid `success: true`, matching `action`, approved `hostname`.
   - Rejects empty/oversized (>2048) token, empty `TURNSTILE_HOSTNAMES`, wrong `action` (`contact` replayed on `consultation`), unapproved `hostname` (`localhost`), and network/500 Siteverify errors (fails closed — pins Review Focus #3).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/integrations.test.ts`
Expected: FAIL (missing `reviews.ts` and `turnstile.ts`).

- [ ] **Step 3: Implement `reviews.ts`, `turnstile.ts`, `TurnstileField.tsx`, `Analytics.tsx`, and wire into `Reviews.tsx`, `layout.tsx`, `/contact`, and `/book`**

- `Reviews.tsx` becomes an `async` Server Component calling `fetchStudioReviews()`. In `"google"` mode it displays the verified star average + review count + verified Google attribution badge and hides the demo disclaimer; in `"demo"` mode it preserves the existing transparent demo notice.
- `TurnstileField.tsx` renders nothing unless `process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY` is non-empty; when active, loads `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit` once, explicitly renders with `action`, writes token to hidden `<input name="cf-turnstile-response" />`, and calls `window.turnstile.reset(widgetId)` whenever `resetNonce` increments after a form attempt.
- `submitContact` and `submitConsultation` call `verifyTurnstileToken` before email validation/sending (reading `cf-turnstile-response` from `FormData` and `cf-connecting-ip`/`x-forwarded-for` via `headers()` when available).
- `Analytics.tsx` renders Plausible script if `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set, or Cloudflare Web Analytics beacon if `NEXT_PUBLIC_CF_BEACON_TOKEN` is set, and renders `null` when both are unset.
- Create `scripts/generate_review_qr.py` (generates a high-contrast 1200×1800 printable PNG shop counter card with Bleeding Ink branding + QR code for any Google review URL) and `LAUNCH-SWITCHBOARD.md` (single-page env-var cutover guide for post-sale launch). Update `.env.example` with all new optional variables.

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npm test`
Expected: PASS (all existing + new Vitest suites green).
Commit: `feat(integrations): add env-gated Google reviews, Turnstile, analytics, and launch switchboard`

---

### Task 7: Full End-to-End Verification, Live Deploy & Pitch Screenshot Pack

**Files:**
- Modify: `scripts/selftest-demo.py`
- Output (local scratch / artifact): `pitch-screenshots/` (desktop `1440×900` + mobile `375×812` captures of live deployed `/`, `/portfolio`, `/coverups`, `/aftercare`, `/book`)

**Interfaces:**
- Consumes: All routes and assets produced by Tasks 1–6.

- [ ] **Step 1: Expand `scripts/selftest-demo.py` to cover all new routes & WebP assets**

Add checks for `/coverups`, `/flash`, `/gift-cards`, `/guides`, `/guides/first-tattoo-johnstown`, `/guides/coverup-tattoo-guide`, `/guides/tattoo-pricing-explained`, and `/images/portfolio/isiah/leopard-sleeve.webp`.

- [ ] **Step 2: Run full local verification suite**

Run: `npm run typecheck && npm run lint && npm test && npm run build`
Expected: `tsc` exit 0, `eslint` 0 errors/0 warnings, all Vitest tests pass, `next build` generates all 24 static/SSG routes cleanly.

- [ ] **Step 3: Commit, push `main`, deploy to Cloudflare Workers, and run live smoke test**

Run: `git push origin main && npm run deploy:cf && python scripts/selftest-demo.py`
Expected: Deploy succeeds (< 3 MiB gzipped Worker), `selftest-demo.py` passes 100%.

- [ ] **Step 4: Capture live mobile + desktop pitch screenshots via Playwright**

Capture crisp screenshots of `https://bleeding-ink-tattoo-web.inquiry-970.workers.dev` across `375×812` and `1440×900` viewports, verify zero console/page errors, and visually inspect the rendered screenshots to confirm flawless layout and contrast.

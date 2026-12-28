# Bleeding Ink Tattooing - "Obsidian Atelier" UI/UX Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the entire visual design, layout architecture, navigation, portfolio discovery, and booking UX of `bleeding-ink-tattoo-web` as a cohesive, photography-first **Obsidian Atelier** dark gallery flagship while preserving all 24 routes, 15 WebP portfolio photos, server actions, env-gated connectors, SEO schemas, and automated tests.

**Architecture:** Retires legacy inline `style={{}}` styling, grunge typography (`Anton`, `Permanent Marker`, `Inter`), alternating dark/beige bands, `HeroBackdrop.tsx`, and `TattooSVG.tsx` in favor of a Tailwind v4 semantic token system (`@theme` in `src/app/globals.css`), `Bricolage Grotesque` + `Plus Jakarta Sans` + `JetBrains Mono` via `next/font/google`, `@phosphor-icons/react` for standardized icons, pure CSS/IntersectionObserver motion with zero scroll listeners, and modular client islands for the dual-filtered portfolio and 3-step consultation wizard.

**Tech Stack:** Next.js 16.4.6 (App Router, SSG), React 19.2.4, TypeScript 5, Tailwind CSS v4, `@phosphor-icons/react`, Vitest 3.2.4, OpenNext + Wrangler (Cloudflare Workers Free tier).

**Spec:** [2026-12-27-obsidian-atelier-redesign-design.md](../specs/2026-12-27-obsidian-atelier-redesign-design.md)

## Global Constraints

- **Obsidian Atelier Theme Lock:** Single cohesive dark gallery palette across all pages (`#0B0B0E` canvas, `#131317` surface, `#1B1B22` raised, `rgba(255,255,255,0.08)` subtle border, `#F4F4F6` primary ink, `#A1A1AA` secondary ink, `#DC2626` solid crimson fill / `#B91C1C` hover, `#F87171` accent text on dark, `#34D399` live open status only). Never use pure `#000000` or legacy `#F5F1E8` beige page bands (except `@media print` black-on-white in `/aftercare`).
- **WCAG AA Contrast Lock:** Every text pair `>= 4.5:1` (`>= 3:1` for large display `>= 24px` and UI borders); `:focus-visible` outline (`2px solid #F4F4F6`, `outline-offset: 3px`) on all interactive controls; `0px` horizontal overflow across `320px`, `375px`, `768px`, `1024px`, and `1440px`.
- **Anti-Slop Rules:** Zero em-dashes (`—`) or decorative en-dashes (`–`) in visible UI copy (use hyphens `-`, commas, or periods); max 1 eyebrow per 3 sections (`<= 3` on Home); zero section-number prefixes (`01 / ...`) as eyebrows; zero overlay tags/pills pasted on top of tattoo photos; zero `window.addEventListener("scroll", ...)` listeners; zero hand-rolled SVG UI icons (use `@phosphor-icons/react`); honor `prefers-reduced-motion` on all transitions/animations.
- **Single Source of Truth (`src/lib/constants.ts`):** Never hardcode `$65`, `(215) 980-1386`, `https://bleedinginktattoo.com`, or policy windows (`60 days`, `18+`, `48`h, `1-2 business days`). Always import `DEPOSIT_MIN`, `DEPOSIT_POLICY`, `SHOP`, `POLICIES`, `SITE_URL`, `OG_IMAGE`, and `STUDIO_IMAGE`.
- **Cloudflare Workers & Next.js 16 Compatibility:** Only one added prod dependency (`@phosphor-icons/react`, tree-shaken); keep `.open-next/worker.js` well under 3 MiB gzipped; keep `"jsx": "react-jsx"`, `images: { unoptimized: true }`, no `global-error.tsx`, no `<Suspense>` bailouts around primary SEO grids/forms, and no UTF-8 BOMs.

## Review Focus

1. **3-step `/book` wizard state & URL pre-fill preservation:** Moving back and forth across Steps 1, 2, and 3 (or arriving via `/book?service=coverups&artist=isiah-jackson&style=Color&ref=Joker`) must never drop `idea`, `size`, `placement`, `isCoverup`, compressed `references` files, or `localStorage` draft data before `submitConsultation` executes. (Pinned in Task 4)
2. **Placement filter normalization on `/portfolio`:** `normalizePlacementGroup` must group `"Forearm"` / `"Upper arm"` -> `"Arm"`, `"Thigh"` / `"Ankle"` -> `"Leg"`, `"Hand"` -> `"Hand"`, `"Neck"` -> `"Neck"` cleanly alongside `?style=` query params while keeping static SSR HTML free of `<Suspense>` fallbacks. (Pinned in Task 3)
3. **`/aftercare` 1-page US Letter print output survives Tailwind v4 obsidian migration:** `@media print` must override obsidian backgrounds/text to clean black-on-white and render all 7 sections + letterhead + footer on exactly 1 US Letter page in Chromium. (Pinned in Task 5 & verified in Task 7)
4. **Zero broken tests or legacy constant regressions during staged migration:** Temporary compatibility token aliases in Task 1 allow every intermediate task commit to pass `typecheck`, `lint`, and `vitest` cleanly; Task 6 purges all obsolete tokens/imports and confirms zero em-dashes and 100% green suites. (Pinned in Tasks 1 & 6)
5. **Cloudflare Workers bundle & zero-scroll-listener discipline:** Tree-shaken `@phosphor-icons/react` imports (`from "@phosphor-icons/react/dist/ssr"` or direct icon imports verified in `next build` / `build:cf`) keep `.open-next/worker.js` comfortably under 3 MiB gzipped, and neither `Navbar.tsx` nor `MobileStickyCTA.tsx` registers `window.addEventListener("scroll", ...)`. (Pinned in Tasks 1 & 7)

---

### Task 1: Obsidian Atelier Design Foundation, Typography, Icons, Global Chrome & `AGENTS.md`

**Files:**
- Modify: `package.json`, `package-lock.json`, `AGENTS.md`
- Modify: `src/lib/constants.ts`, `src/app/globals.css`, `src/app/layout.tsx`
- Create: `src/components/Reveal.tsx`, `src/components/PageHeader.tsx`
- Modify: `src/components/Button.tsx`, `src/components/Breadcrumbs.tsx`, `src/components/SectionHeading.tsx`, `src/components/OpenStatusBadge.tsx`, `src/components/TocList.tsx`, `src/components/Navbar.tsx`, `src/components/MobileStickyCTA.tsx`, `src/components/Footer.tsx`
- Test: `tests/data-integrity.test.ts` (verify existing suites stay green + zero scroll listeners in Navbar/MobileStickyCTA)

**Interfaces:**
- Produces:
  - Tailwind v4 `@theme` tokens in `src/app/globals.css`: `bg-canvas`, `bg-surface`, `bg-surface-raised`, `text-ink-primary`, `text-ink-secondary`, `text-ink-muted`, `bg-accent`, `bg-accent-hover`, `text-accent-text`, `text-status-open`, `font-display`, `font-body`, `font-mono`
  - Shared utility/component classes in `src/app/globals.css`: `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.form-input`, `.grain-overlay`, `.animate-fade-up`, and preserved `@media print` `.print-care-*` rules
  - `<Reveal delayMs?: number className?: string>{children}</Reveal>` (IntersectionObserver once-reveal client leaf)
  - `<PageHeader headline: string description?: string eyebrow?: string breadcrumbs: { label: string; href: string }[] badge?: React.ReactNode actions?: React.ReactNode />` (Server Component compact editorial header)
  - Updated `Navbar` (floating glass pill `<= 64px`, 5 primary links + `More` dropdown + phone icon + `Book Now` pill, zero scroll listener), `MobileStickyCTA` (floating pill dock, zero scroll listener), `Footer` (4-column obsidian footer with 14 Explore links)

- [ ] **Step 1: Install `@phosphor-icons/react` and add structural guard test**

Run: `npm install @phosphor-icons/react`
Add a focused test in `tests/data-integrity.test.ts` verifying `src/components/Navbar.tsx` and `src/components/MobileStickyCTA.tsx` do not register `addEventListener("scroll"` (pins Review Focus #5). Run `npx vitest run tests/data-integrity.test.ts` to confirm RED before refactoring Navbar & MobileStickyCTA.

- [ ] **Step 2: Configure Obsidian Atelier tokens, fonts, and `globals.css`**

- Update `src/app/layout.tsx` to load `Bricolage_Grotesque` (`--font-bricolage`), `Plus_Jakarta_Sans` (`--font-jakarta`), and `JetBrains_Mono` (`--font-jetbrains-mono`), mount `<div aria-hidden="true" className="grain-overlay" />`, and apply obsidian `bg-canvas text-ink-primary font-body antialiased`. Keep `themeColor: "#0B0B0E"`, metadata, JSON-LD, `<Analytics />`, skip-link, and `noscript`.
- Update `src/lib/constants.ts`: define canonical Obsidian Atelier tokens (`CANVAS`, `SURFACE`, `SURFACE_RAISED`, `INK_PRIMARY`, `INK_SECONDARY`, `INK_MUTED`, `ACCENT`, `ACCENT_HOVER`, `ACCENT_TEXT`, `STATUS_OPEN`) and keep temporary deprecated aliases (`BLEED_RED`, `BLEED_RED_BRIGHT`, `INK_BLACK`, `BONE_WHITE`, `ASH_GRAY`, `GOLD`) pointing to obsidian-compatible values until Task 6 purges them so all untouched routes compile cleanly. Clean em-dashes in `SITE_DESCRIPTION` if present while preserving policy facts.
- Rebuild `src/app/globals.css` with Tailwind v4 `@theme` tokens, unified pill button classes, obsidian `.form-input`, `:focus-visible`, `.grain-overlay`, `prefers-reduced-motion`-gated `@keyframes fade-up`, Safari `summary::-webkit-details-marker`, and intact 1-page `@media print` `.print-care-*` styles.

- [ ] **Step 3: Build `Reveal`, `PageHeader`, primitives, and Global Chrome (`Navbar`, `MobileStickyCTA`, `Footer`)**

- Create `src/components/Reveal.tsx` and `src/components/PageHeader.tsx`.
- Modernize `Button.tsx`, `Breadcrumbs.tsx`, `SectionHeading.tsx`, `OpenStatusBadge.tsx`, and `TocList.tsx` using Tailwind v4 obsidian tokens + Phosphor icons (`@phosphor-icons/react/dist/ssr` in Server Components, `@phosphor-icons/react` in Client Components).
- Rebuild `Navbar.tsx` (floating glass pill, 5 links + keyboard-accessible `More` popover + phone icon link + `Book Now` pill + accessible full-screen mobile drawer with focus trap & `Escape` restore, zero scroll listener), `MobileStickyCTA.tsx` (floating frosted pill dock with `Call`, `Work`, `Book Now`, zero scroll listener, hidden on `/book` & print), and `Footer.tsx` (architectural 4-column obsidian footer).
- Update `AGENTS.md` to document the new Obsidian Atelier Tailwind v4 design system, fonts, icon library, and retirement of inline styles.

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npm test`
Expected: PASS (0 TS errors, 0 ESLint errors/warnings, all tests passing including zero-scroll-listener guard).
Commit: `feat(design): establish Obsidian Atelier tokens, typography, icons, and global chrome`

---

### Task 2: Photo-First Home Flagship (`Hero`, `HomePage`, `Reviews`, `InstagramFeed`)

**Files:**
- Modify: `src/components/Hero.tsx`, `src/app/page.tsx`, `src/components/Reviews.tsx`, `src/components/InstagramFeed.tsx`
- Delete: `src/components/HeroBackdrop.tsx`

**Interfaces:**
- Consumes: `Reveal`, `OptimizedPhoto`, `OpenStatusBadge`, `PORTFOLIO`, `ARTISTS`, `SERVICES`, `fetchStudioReviews`, `fetchInstagramPosts`, `SHOP`, `DEPOSIT_MIN`, `DEPOSIT_POLICY`, `POLICIES`, `mapsEmbedUrl`, `mapsLink`, `telLink`, `formatUSD`.
- Produces:
  - Updated `Hero.tsx`: supports both the new Home Asymmetric Split Photo Hero (default `variant="home"`, featuring 3 real WebP tattoos `leopard-sleeve`, `joker-mask-leg`, `pinhead-coverup-forearm` right above the fold with zero blood drops and zero text pasted over photos) and a sleek obsidian compact fallback (`variant="compact"`) so inner pages stay clean until Tasks 3-6 swap them to `PageHeader`.

- [ ] **Step 1: Delete `src/components/HeroBackdrop.tsx` and rebuild `src/components/Hero.tsx`**

Implement the asymmetric split photo hero (`min-h-[min(88dvh,820px)] pt-24 pb-12`): left 55% holds live `OpenStatusBadge`, 2-line `Bricolage Grotesque` `<h1>`, concise `<= 20`-word subtext, and dual pill CTAs (`Book Now` + `View Portfolio`); right 45% displays the 3-photo asymmetric WebP showcase (`fetchPriority="high"` on lead tile, zero overlay badges on photos). Clean obsidian compact variant for transitional inner pages.

- [ ] **Step 2: Rebuild `src/components/Reviews.tsx` and `src/components/InstagramFeed.tsx`**

- `Reviews.tsx`: keep `async` Server Component calling `fetchStudioReviews()` and emitting `AggregateRating` JSON-LD only in `"google"` mode; style cards on obsidian `bg-surface border border-white/10 rounded-2xl`, Phosphor `Star` icons, crisp max-3-line quotes with real typographic quotes and zero em-dashes, clean disclosed demo notice in `"demo"` mode.
- `InstagramFeed.tsx`: keep `async` Server Component calling `fetchInstagramPosts(6)`; render edge-to-edge 6-column rounded photo gallery (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3`) with clean hover caption reveal and `@ibleedink_600` pill button.

- [ ] **Step 3: Rebuild `src/app/page.tsx` with 9 distinct, non-repeating layout families**

1. Asymmetric Split Photo Hero (`Hero`)
2. Quiet Studio Facts Hairline Strip (4 columns separated by hairlines, no card boxes: Galleria location, `$65` deposit, Free consults Tue-Sat, `18+` valid ID)
3. Asymmetric 5-Piece Bento Portfolio Showcase (1 large 2x2 anchor tile `leopard-sleeve` + 4 tiles `joker-mask-leg`, `pinhead-coverup-forearm`, `floral-lilies-fineline`, `cherub-skeleton-hand` — clean below-image captions, zero overlay tags on photos)
4. Coverup Specialty Split Spotlight (`pinhead-coverup-forearm` + `skull-hand-piece` visual stack + direct CTAs to `/coverups` & `/book?service=coverups`)
5. Horizontal Hairline Services Index (4 editorial rows with thumbnails, starting prices, durations, and arrows — not 3 equal cards!)
6. Resident Artists Editorial Duo (Isiah portrait card + Courtney monogram card)
7. Client Reviews Row (`<Reviews />`)
8. Live Studio Feed (`<InstagramFeed />`)
9. Visit & Dark-Styled Google Map Split Band (`rounded-2xl` map with subtle dark-mode CSS filter)

Verify strictly `<= 3` eyebrows on the entire page, zero em-dashes, and zero repeated portfolio photos between Bento, Coverup Spotlight (keep distinct or clearly framed), Services, and IG Feed.

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npm test`
Expected: PASS (0 errors, 0 warnings, all tests green).
Commit: `feat(home): rebuild Home flagship with photo-first split hero, Bento showcase, and obsidian editorial sections`

---

### Task 3: Dual-Filtered `/portfolio` (Style + Placement) & Frosted Lightbox

**Files:**
- Create: `src/lib/portfolio-filters.ts`
- Create: `tests/portfolio-filters.test.ts`
- Modify: `src/components/PortfolioCard.tsx`, `src/components/PortfolioGrid.tsx`, `src/components/PortfolioLightbox.tsx`, `src/app/portfolio/page.tsx`, `src/types/index.ts`
- Delete: `src/components/TattooSVG.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO`, `PORTFOLIO_STYLES`, `PORTFOLIO_ARTISTS`, `getArtist`, `OptimizedPhoto`, `PageHeader`, `Reveal`.
- Produces:
  - `PlacementGroup = "Arm" | "Hand" | "Leg" | "Neck" | "Other"`
  - `normalizePlacementGroup(placement: string): PlacementGroup`
  - `getPlacementGroups(pieces: PortfolioPiece[]): PlacementGroup[]`
  - `filterPortfolio(pieces: PortfolioPiece[], filters: { style?: string | null; placement?: PlacementGroup | null; artist?: string | null }): PortfolioPiece[]`

- [ ] **Step 1: Write failing tests in `tests/portfolio-filters.test.ts`**

Test:
1. `normalizePlacementGroup` maps `"Forearm"` and `"Upper arm"` -> `"Arm"`, `"Thigh"` and `"Ankle"` -> `"Leg"`, `"Hand"` -> `"Hand"`, `"Neck"` -> `"Neck"`, `"Ribs"` -> `"Other"` (case-insensitive).
2. `getPlacementGroups(PORTFOLIO)` returns sorted unique groups covering all 15 pieces (`["Arm", "Hand", "Leg", "Neck"]`).
3. `filterPortfolio` composes `style` + `placement` + `artist` accurately (e.g., `style: "Blackwork", placement: "Arm"` returns only arm blackwork pieces; `null` filters return all pieces). (Pins Review Focus #2)

- [ ] **Step 2: Run test to verify RED**

Run: `npx vitest run tests/portfolio-filters.test.ts`
Expected: FAIL (`Cannot find module '@/lib/portfolio-filters'`).

- [ ] **Step 3: Implement `portfolio-filters.ts`, delete `TattooSVG.tsx`, and rebuild `PortfolioCard`, `PortfolioGrid`, `PortfolioLightbox`, and `/portfolio`**

- Delete `src/components/TattooSVG.tsx`.
- `PortfolioCard.tsx`: full-bleed `rounded-2xl` 1:1 `<OptimizedPhoto>` with **zero overlay tags/buttons on the image**, subtle `group-hover:scale-[1.03]`, crisp title + single monospace metadata line below (`Black & Grey / Upper arm / 6x12"`).
- `PortfolioGrid.tsx`: Style filter pills (`?style=`) + Body Placement filter pills (`?placement=`) + auto-surfacing Artist filter pills (`?artist=`) synced via `useSyncExternalStore` (zero `<Suspense>` bailout), clear-filters button on empty matches, and editorial 3-column responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`).
- `PortfolioLightbox.tsx`: deep obsidian `backdrop-blur-2xl` dialog (`role="dialog"`, `aria-modal="true"`), Phosphor `X`, `CaretLeft`, `CaretRight`, `ArrowUpRight` icons, keyboard + swipe navigation, full-res image left/top + metadata + **`Book Similar Piece`** pill CTA (`/book?artist=...&style=...&ref=...`) + Instagram link right/bottom.
- `src/app/portfolio/page.tsx`: compact `<PageHeader>` + `<PortfolioGrid />` + clean bottom obsidian CTA panel.

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npm test`
Expected: PASS (all tests including `portfolio-filters.test.ts` green).
Commit: `feat(portfolio): add body placement filtering, gallery-first cards, and frosted lightbox`

---

### Task 4: Progressive 3-Step Booking Wizard (`/book`) & `/contact` Redesign

**Files:**
- Create: `src/lib/booking-wizard.ts`
- Create: `tests/booking-wizard.test.ts`
- Modify: `src/app/book/ConsultationForm.tsx`, `src/app/book/page.tsx`, `src/components/GlossGeniusEmbed.tsx`, `src/app/contact/ContactForm.tsx`, `src/app/contact/page.tsx`

**Interfaces:**
- Consumes: `submitConsultation` (`src/app/book/actions.ts`), `submitContact` (`src/app/contact/actions.ts`), `TurnstileField`, `OptimizedPhoto`, `PageHeader`, `OpenStatusBadge`, `ARTISTS`, `DEPOSIT_MIN`, `DEPOSIT_POLICY`, `POLICIES`, `SHOP`.
- Produces:
  - `BookingDraft`, `SIZE_OPTIONS`, `PLACEMENT_OPTIONS`, `ARTIST_OPTIONS`, `FIRST_TATTOO_OPTIONS`
  - `validateStep1(draft: Pick<BookingDraft, "size" | "placement" | "idea">): string | null`
  - `validateStep3(draft: Pick<BookingDraft, "name" | "phone" | "email">): string | null`
  - `parseBookSearchParams(search: string): { artist: string; style: string; service: string; ref: string; isCoverup: boolean; seedIdea: string; refLabel: string }`

- [ ] **Step 1: Write failing tests in `tests/booking-wizard.test.ts`**

Test:
1. `validateStep1` requires valid `size`, valid `placement`, and `idea.trim().length >= 20` (returning clear error messages otherwise, `null` when valid).
2. `validateStep3` validates `name` (`>= 2`), `email` format, and 10-digit `phone`.
3. `parseBookSearchParams("?service=coverups&artist=isiah-jackson&style=Color&ref=Joker")` returns `isCoverup: true`, `artist: "isiah-jackson"`, non-empty `seedIdea` and `refLabel`, and ignores invalid artist slugs cleanly. (Pins Review Focus #1)

- [ ] **Step 2: Run test to verify RED**

Run: `npx vitest run tests/booking-wizard.test.ts`
Expected: FAIL (`Cannot find module '@/lib/booking-wizard'`).

- [ ] **Step 3: Implement `booking-wizard.ts`, 3-step `ConsultationForm.tsx`, `GlossGeniusEmbed.tsx`, `/book`, and `/contact`**

- Rebuild `ConsultationForm.tsx` as a 3-step obsidian wizard (`1. Your Piece` -> `2. Artist & Timing` -> `3. Contact & Send`) with clickable progress steps, visual selectable Size cards, tap-to-select Placement pills, Coverup toggle + existing-tattoo photo hint, drag/tap 3-photo reference uploader (keeping client-side JPEG compression), visual Artist cards (Isiah `<OptimizedPhoto>` portrait + Courtney monogram), First Tattoo segmented pills, live selection recap, `$65` deposit clarity, `<TurnstileField action="consultation" />`, and `localStorage` draft save/restore.
- Ensure `handleSubmit` constructs `FormData` directly from React state + `photos` + `TurnstileField` hidden input + honeypot so values across all 3 steps are always submitted cleanly regardless of which step DOM nodes are mounted.
- Rebuild `GlossGeniusEmbed.tsx` (modern obsidian segmented pill switcher), `src/app/book/page.tsx` (compact `<PageHeader>` + 2-column desktop wizard + sticky deposit/what-happens-next rail), `src/app/contact/ContactForm.tsx`, and `src/app/contact/page.tsx` (dark-styled Google Map + live `OpenStatusBadge` + obsidian hours card).

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npm test`
Expected: PASS (all tests including `booking-wizard.test.ts` and `tests/actions.test.ts` green).
Commit: `feat(booking): rebuild /book as 3-step mobile wizard and modernize /contact`

---

### Task 5: Core Conversion & Utility Inner Pages (`/artists`, `/coverups`, `/aftercare`, `/services`, `/pricing`)

**Files:**
- Modify: `src/components/ArtistCard.tsx`, `src/components/ServiceCard.tsx`, `src/components/CoverupReadinessChecker.tsx`, `src/components/AftercareTracker.tsx`
- Modify: `src/app/artists/page.tsx`, `src/app/artists/[slug]/page.tsx`, `src/app/coverups/page.tsx`, `src/app/aftercare/page.tsx`, `src/app/services/page.tsx`, `src/app/pricing/page.tsx`

**Interfaces:**
- Consumes: `PageHeader`, `OptimizedPhoto`, `PortfolioCard`, `evaluateCoverupReadiness`, `getHealingStage`, `ARTISTS`, `SERVICES`, `PORTFOLIO`, `DEPOSIT_MIN`, `POLICIES`, `SHOP`.

- [ ] **Step 1: Modernize `ArtistCard.tsx`, `ServiceCard.tsx`, `/artists`, and `/artists/[slug]`**

Replace all inline `style={{}}` and bone-white blocks with Tailwind v4 obsidian surfaces, `rounded-2xl` media frames, Phosphor icons, and `<PageHeader>`. Preserve `Person` JSON-LD on `/artists/[slug]` and direct `/book?artist=${artist.slug}` booking CTA.

- [ ] **Step 2: Modernize `CoverupReadinessChecker.tsx`, `/coverups`, `/services`, and `/pricing`**

- Upgrade `CoverupReadinessChecker.tsx` with obsidian pill toggles, scoped `aria-live="polite"` on verdict badge + headline only, and clean crimson CTA pill to `assessment.bookHref`.
- Upgrade `/coverups` (preserving `FAQPage` JSON-LD and Isiah's verified coverup pieces), `/services` (preserving `Service` JSON-LD and `/coverups` cross-link), and `/pricing` (clean obsidian starting-price grid + transparent deposit/policy cards, zero em-dashes).

- [ ] **Step 3: Modernize `AftercareTracker.tsx` and `/aftercare` while preserving 1-page print sheet**

- Upgrade `AftercareTracker.tsx` (obsidian card, dark-themed `<input type="date">` with `color-scheme: dark`, rounded quick-select pills, highlighted active stage card with Phosphor icons, **`Print 1-Page Care Sheet`** pill button).
- Upgrade `/aftercare/page.tsx` using `<PageHeader>` (marked `className="no-print"`), obsidian TOC, and 7 care sections while **preserving exact `.print-care-header`, `.print-care-sheet`, `.print-care-article`, `.print-care-number`, `.print-care-summary`, `.print-care-list`, and `.print-care-footer` classes** so `@media print` still renders a crisp 1-page black-on-white US Letter handout (pins Review Focus #3).

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npm test`
Expected: PASS.
Commit: `feat(pages): overhaul /artists, /coverups, /aftercare, /services, and /pricing in Obsidian Atelier`

---

### Task 6: Growth & Content Pages (`/flash`, `/gift-cards`, `/guides`, `/faq`, `/about`, `/legal`, `not-found`) + Legacy Token Purge

**Files:**
- Modify: `src/app/flash/page.tsx`, `src/app/gift-cards/page.tsx`, `src/app/guides/page.tsx`, `src/app/guides/[slug]/page.tsx`, `src/app/faq/page.tsx`, `src/app/about/page.tsx`, `src/app/legal/page.tsx`, `src/app/not-found.tsx`
- Modify: `src/lib/constants.ts`, `src/data/faqs.ts`, `src/data/guides.ts`, `src/data/portfolio.ts`, `src/data/services.ts`, `src/data/artists.ts`, `src/lib/aftercare.ts`, `src/lib/coverup.ts`, `src/lib/reviews.ts`, `src/lib/hours.ts` (zero-em-dash copy pass + remove obsolete legacy color constants once all consumers are migrated)
- Modify: `tests/hours.test.ts` / `tests/data-integrity.test.ts` (if em-dash cleanup touches tested punctuation strings, update expectations explicitly + add a data/UI em-dash guard if appropriate)

**Interfaces:**
- Consumes: `PageHeader`, `OptimizedPhoto`, `PortfolioCard`, `OpenStatusBadge`, `TocList`, `GUIDES`, `getGuide`, `isValidGiftCardUrl`, `FAQS`, `SHOP`, `DEPOSIT_MIN`, `POLICIES`.

- [ ] **Step 1: Modernize `/flash`, `/gift-cards`, `/guides`, and `/guides/[slug]`**

- `/flash`: `<PageHeader>`, live `OpenStatusBadge` status bar, clean obsidian walk-in guide, 4 real fine-line/blackwork pieces via `PortfolioCard`, tap-to-call + `Book Now` CTAs.
- `/gift-cards`: `<PageHeader>`, bespoke typographic obsidian gift certificate visual card (subtle radial sheen + hairline border + studio monogram, zero fake checkout), Galleria pickup details, and env-gated `isValidGiftCardUrl(process.env.NEXT_PUBLIC_GIFT_CARD_URL)` button.
- `/guides` & `/guides/[slug]`: `<PageHeader>`, asymmetric obsidian article index cards, readable `max-w-[65ch]` prose + sticky desktop TOC sidebar on `/guides/[slug]`, preserved `Article` JSON-LD.

- [ ] **Step 2: Modernize `/faq`, `/about`, `/legal`, and `not-found.tsx`**

- `/faq`: sleek obsidian `<details>` accordions with Phosphor `Plus` rotation, preserved `id="q1"`..`id="q10"` anchors & `FAQPage` JSON-LD.
- `/about`: editorial studio story paired with Isiah's `<OptimizedPhoto>` studio shot + shop principles + Galleria visit card.
- `/legal` & `not-found.tsx`: clean obsidian typography (`not-found.tsx` strictly `<div>` without `<html>` wrapper per Next 16 rule).

- [ ] **Step 3: Purge legacy tokens & sweep UI copy for zero em-dashes**

- Remove obsolete legacy aliases (`BLEED_RED`, `BLEED_RED_BRIGHT`, `INK_BLACK`, `BONE_WHITE`, `ASH_GRAY`, `GOLD`) from `src/lib/constants.ts` and verify `grep` finds zero leftover references across `src/`.
- Replace remaining em-dashes (`—`) in visible UI strings across `src/app/`, `src/components/`, `src/data/`, and `src/lib/` (keeping hyphen `-` or clean punctuation, and keeping all tests & `selftest-demo.py` markers consistent).

- [ ] **Step 4: Run verification & commit**

Run: `npm run typecheck && npm run lint && npm test`
Expected: PASS (0 errors, 0 warnings, all unit tests passing).
Commit: `feat(pages): overhaul /flash, /gift-cards, /guides, /faq, /about, /legal and purge legacy tokens`

---

### Task 7: End-to-End Verification, Print & Viewport Audit, Live Deploy & Obsidian Atelier Pitch Showcase

**Files:**
- Modify: `scripts/selftest-demo.py` (sync any updated hero/page text markers while preserving all 29+ route/asset/JSON-LD/header checks)
- Output (artifact): updated `pitch-screenshots/` + `pitch-showcase.md` capturing the live deployed Obsidian Atelier redesign

**Interfaces:**
- Consumes: All 24 routes, new Tailwind v4 design system, `@phosphor-icons/react`, dual-filtered `/portfolio`, 3-step `/book` wizard, and 1-page `/aftercare` print sheet.

- [ ] **Step 1: Sync `scripts/selftest-demo.py` and run full local verification**

Run: `npm run typecheck && npm run lint && npm test && npm run build`
Expected: `tsc` exit 0, `eslint` 0 errors/0 warnings, all Vitest suites pass, `next build` builds all 24 static/SSG routes cleanly with 0 UTF-8 BOMs across all changed files.

- [ ] **Step 2: Run automated Chromium verification across viewports and interactive flows**

Against local `next start`, verify:
1. `0` console errors and `0` page errors across `/`, `/portfolio`, `/coverups`, `/aftercare`, `/book`, `/flash`, `/guides`, `/guides/first-tattoo-johnstown`, `/gift-cards`, `/artists`, `/artists/isiah-jackson`, `/services`, `/pricing`, `/faq`, `/contact`, `/about`, `/legal`.
2. `0px` horizontal overflow at `320px`, `375px`, `768px`, `1024px`, and `1440px`.
3. Interactive smoke checks: `/portfolio` Placement filter + Lightbox open/next/close, `/book` 3-step wizard stepping + Step 1 validation, `/aftercare` quick-select stage pill, and `Navbar` `More` popover.
4. `/aftercare` US Letter PDF export confirms `pages === 1` and crisp black-on-white typography.

- [ ] **Step 3: Whole-Branch Final Review, Merge to `main`, Deploy to Cloudflare Workers & Live Verification**

After Final Review passes cleanly:
- Merge to `main`, push `origin/main`, run `npm run deploy:cf` (verifying Worker gzipped size stays comfortably under 3 MiB), run `python scripts/selftest-demo.py` against `https://bleeding-ink-tattoo-web.inquiry-970.workers.dev` (100% PASS), and capture fresh live desktop (`1440x900`) and 2x Retina mobile (`375x812`) screenshots into the pitch showcase artifact.

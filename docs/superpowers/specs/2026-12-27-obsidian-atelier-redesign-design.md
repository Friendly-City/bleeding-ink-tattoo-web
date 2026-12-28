# Bleeding Ink Tattooing - "Obsidian Atelier" Complete UI/UX Overhaul Design

**Date:** 2026-12-27  
**Status:** Draft for builder check and approval  
**Scope:** Complete visual, layout, typography, navigation, and interaction redesign across all 24 routes and shared UI components, retiring the legacy grunge/inline-style system while preserving 100% of verified data, WebP assets, SEO schemas, backend connectors, and automated test guarantees.

---

## 1. Intent & Why

Bleeding Ink Tattooing (500 Galleria Dr, Johnstown, PA) gets the vast majority of its client traffic from Instagram mobile bio taps (`@ibleedink_600`). Meanwhile, 4 of the top 5 Johnstown competitors have only Facebook pages and the sole competitor site is a basic 1-page Square storefront.

The existing site's engineering is solid (24 routes, 15 verified real tattoos in WebP, working Resend photo-upload booking, coverup readiness checker, aftercare tracker/print sheet, env-gated integrations, 60 passing tests), **but its visual layer looks dated**:
- 2010s grunge poster aesthetic (`Anton` all-caps condensed, `Permanent Marker` script, floating SVG blood drops, heavy red glow shadows).
- Jarring back-and-forth theme inversions between `#0A0A0A` dark blocks and `#F5F1E8` warm beige blocks on the same page.
- A text-only centered Hero that hides Isiah's actual tattoo photography below the fold.
- Boxy sharp-cornered cards (`0px` radius), a 9-link crowded desktop navbar, and an intimidating 10-field wall of form inputs on `/book`.
- Legacy inline `style={{}}` styling locked by `AGENTS.md`, preventing crisp Tailwind v4 responsive utilities, unified spacing scales, and smooth hover/focus micro-interactions.

**Goal:** Treat the old styling as dead and rebuild the entire presentation & UX layer as an **Obsidian Atelier** - a contemporary, photography-first, museum-grade dark tattoo studio flagship and frictionless mobile booking engine.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
1. **3-Second Mobile Trust:** Show Isiah's real tattoo artistry (`leopard-sleeve`, `joker-mask-leg`, `pinhead-coverup-forearm`) in the very first viewport alongside a clear `Book Consultation` CTA and live open-status indicator.
2. **Cohesive Visual System:** Single locked obsidian dark-gallery theme across all pages (zero light/dark section flips), disciplined typography, unified corner radii, and one refined vermilion-crimson accent.
3. **Modern UX Flows:**
   - Uncluttered floating glass navbar (5 primary links + `More` menu + single `Book Now` CTA, `<= 68px` height).
   - Asymmetric Bento Home gallery + enhanced `/portfolio` with **Style AND Body Placement** filters + frosted full-bleed Lightbox.
   - Progressive **3-step mobile-first consultation wizard** on `/book` with visual size cards, tap-to-select placement chips, coverup toggle with photo dropzone, and visual artist cards.
   - Clean, zero-scroll-listener floating mobile bottom dock (`< 768px`).
4. **Preserve Every Working Capability:** Keep all 24 routes, URL query contracts (`/book?service=coverups&artist=...&style=...&ref=...`, `/portfolio?style=...`), Resend server actions & photo attachments, Turnstile, Google Reviews + `AggregateRating`, Behold/Meta IG feed, GlossGenius toggle, Gift Cards env gate, 1-page US Letter `/aftercare` print stylesheet, JSON-LD schemas, and `selftest-demo.py` markers (updated cleanly where copy evolves).

### Non-Goals
- No CMS migration, database, user accounts, or payment gateway buildout.
- No WebGL / Three.js 3D body models (bloats mobile load and Cloudflare Workers bundle).
- No GSAP scroll-hijacking or heavy animation runtimes (use hardware-accelerated CSS transitions/keyframes + IntersectionObserver reveal hooks so Cloudflare Workers stays well under the 3 MiB gzipped Free-tier limit).
- No light-mode toggle (Obsidian Atelier is deliberately dark-locked so tattoo skin tones and black-and-grey realism read like gallery plates; `/aftercare` print output remains crisp black-on-white via `@media print`).
- No invented policies, unverified piercings claims, fake stock counters, or placeholder reviews beyond the existing clearly disclosed demo testimonials.

### Anti-Goals (Hard Failures)
- **Zero legacy remnants:** Delete `HeroBackdrop.tsx`, `TattooSVG.tsx` (all 15 pieces use real photos), `Anton` / `Permanent Marker` / `Inter` fonts, floating blood-drop SVGs, and alternating bone-white page bands.
- **Zero AI-slop tells:** Zero em-dashes (`—`) or decorative en-dashes (`–`) in visible UI copy (use hyphens `-`, commas, or periods; note existing test assertions and data strings updated cleanly where needed); zero pure `#000000` backgrounds; zero generic 3-equal-card horizontal rows repeated across sections; max 1 eyebrow per 3 sections; zero section-number prefixes (`01 / ...`) as eyebrows; zero pills/badges overlaid directly on top of tattoo photos; zero `window.addEventListener("scroll", ...)` listeners; zero hand-rolled SVG UI icons.
- **Zero WCAG AA regressions:** Every text/UI pair strictly meets WCAG AA (`>= 4.5:1` normal text, `>= 3:1` large display/UI borders), keyboard `:focus-visible` rings everywhere, `prefers-reduced-motion` respected on all animations, `0px` horizontal overflow at `320px`, `375px`, `768px`, `1024px`, and `1440px`.

---

## 3. Approaches Considered

| Approach | Summary | Trade-offs | Decision |
|---|---|---|---|
| **A. Obsidian Atelier (Dark Gallery Flagship)** | Deep obsidian canvas (`#0B0B0E` / `#131317` / `#1B1B22`), single vermilion-crimson accent (`#DC2626` / `#F87171`), `Bricolage Grotesque` + `Plus Jakarta Sans` + `JetBrains Mono`, unified soft radii (`16px` / `12px` / pills), photo-first asymmetric split hero, Bento showcase, 3-step booking wizard. | Dark-only theme requires strict contrast verification on every surface and form input. | **Selected** - Makes Isiah's dark realism, horror, coverups, and vibrant color tattoos pop like framed gallery work while feeling modern, warm, and high-trust to Instagram traffic. |
| **B. Gallery Chalk & Charcoal (Light Editorial)** | Crisp off-white architectural canvas (`#FAFAFA`) with stark black type and crimson accents (Brooklyn fine-line atelier style). | Bright white creates harsh glare around warm-lit studio photos of fresh black-and-grey horror and heavy coverup work. | Rejected - Fights the tonal weight of Isiah's strongest work. |
| **C. Swiss Brutalist Ink (Monochrome Grid)** | Razor-sharp `0px` hairline grid, oversized monochrome Swiss typography, minimal softness (Sang Bleu style). | Feels cold and intimidating to mainstream Johnstown Galleria walk-ins and first-time tattoo clients. | Rejected - Wrong emotional fit for a welcoming local studio. |

---

## 4. Design System Specification ("Obsidian Atelier")

### 4.1 Color Tokens (Single Source of Truth in `src/app/globals.css` `@theme` + `src/lib/constants.ts`)

All surfaces stay inside one cool-neutral obsidian tonal ladder. No pure `#000000`, no `#F5F1E8` beige/cream blocks.

| Semantic Token | Hex / Value | Role | Verified Contrast |
|---|---|---|---|
| `--color-canvas` | `#0B0B0E` | Primary page background | Base |
| `--color-surface` | `#131317` | Elevated cards, form panels, modals | `1.07:1` subtle lift from canvas |
| `--color-surface-raised` | `#1B1B22` | Interactive hover states, inputs, chips | Clear interactive separation |
| `--color-border-subtle` | `rgba(255, 255, 255, 0.08)` | Hairline structural dividers & card borders | Hairline |
| `--color-border-strong` | `rgba(255, 255, 255, 0.18)` | Active input borders, secondary pill outlines | `>= 3:1` UI boundary |
| `--color-ink-primary` | `#F4F4F6` | Headings, primary copy, active labels | `17.9:1` on canvas / `16.4:1` on surface (AAA) |
| `--color-ink-secondary` | `#A1A1AA` | Body paragraphs, descriptions, helper text | `7.6:1` on canvas / `7.0:1` on surface (AAA) |
| `--color-ink-muted` | `#7E7E8A` | Captions, inactive metadata (large/labels only; use `#90909C` `5.6:1` for small `12px` text) | `>= 5.1:1` on canvas (AA) |
| `--color-accent` | `#DC2626` | Primary solid button fills (`#FFFFFF` text = `4.83:1` AA, `#B91C1C` hover = `6.47:1` AA) | `4.83:1` fill with `#FFFFFF` text (AA) |
| `--color-accent-hover` | `#B91C1C` | Primary CTA hover & deep fill | `6.47:1` with `#FFFFFF` text (AA) |
| `--color-accent-text` | `#F87171` | Accent text, active links, validation errors on obsidian surfaces | `7.3:1` on canvas / `6.7:1` on surface (AA/AAA) |
| `--color-status-open` | `#34D399` | Live "Open now" semantic indicator dot/text ONLY | `10.9:1` on canvas (AAA) |
| `--color-focus-ring` | `#F4F4F6` | `2px` `:focus-visible` outline (`outline-offset: 3px`) | `17.9:1` on canvas |

**Legacy constant exports (`src/lib/constants.ts`):** Update exported palette constants (`OBSIDIAN`, `SURFACE`, `SURFACE_RAISED`, `INK_PRIMARY`, `INK_SECONDARY`, `ACCENT`, `ACCENT_TEXT`, etc.) and remove obsolete beige/gold tokens once all components are migrated. Keep `DEPOSIT_MIN`, `DEPOSIT_POLICY`, `POLICIES`, `SHOP`, `SITE_URL`, `SITE_DESCRIPTION`, `OG_IMAGE`, and `STUDIO_IMAGE` untouched as the single business source of truth.

### 4.2 Typography (`next/font/google` in `src/app/layout.tsx`)

Retire `Anton`, `Permanent Marker`, and `Inter`. Load 3 fonts with `display: "swap"`:
- **`--font-display` -> `Bricolage Grotesque`** (weights `600`, `700`, `800`): Sculptural neo-grotesk display font with subtle ink-trap geometry. Used for `h1`–`h3` and brand wordmark. Tracking `-0.03em` to `-0.02em`, `leading-[1.05]` (never `< 1.05` so descenders never clip).
- **`--font-body` -> `Plus Jakarta Sans`** (weights `400`, `500`, `600`, `700`): Clean, contemporary geometric-humanist sans for all UI, paragraphs (`max-w-[65ch]`, `leading-relaxed`), navigation, and forms.
- **`--font-mono` -> `JetBrains Mono`** (weights `400`, `500`): Strictly reserved for concise tabular specs: hours, `$65` deposit figures, dimensions (`6x12"`), dates, and live status tags.

### 4.3 Shape, Spacing & Motion System

- **Shape Consistency Lock:**
  - `rounded-2xl` (`16px`): Media containers, gallery cards, feature panels, modals, booking wizard card.
  - `rounded-xl` (`12px`): Form inputs, select dropdowns, upload dropzones, compact callout panels.
  - `rounded-full` (`9999px`): Primary & secondary CTA buttons, filter chips, status badges, floating navbar shell, mobile dock.
- **Container & Breakpoints:** Standard `max-w-7xl mx-auto px-5 sm:px-6 lg:px-8`. All multi-column desktop grids explicitly declare `grid-cols-1` mobile base and collapse cleanly `< 768px` with `0px` overflow down to `320px`.
- **Icons (`@phosphor-icons/react`):** Install `@phosphor-icons/react` as a single standardized icon family (`weight="regular"` globally, `size={18}`/`20`). Remove all hand-rolled SVG UI icons (`PhoneIcon`, hamburger SVGs, close `X` SVGs, `HeroBackdrop.tsx`, `TattooSVG.tsx`).
- **Motion System (Zero Scroll Listeners):**
  - Subtle CSS keyframe entry stagger (`@keyframes fade-up`, `cubic-bezier(0.16, 1, 0.3, 1)`, `450ms`) gated behind `@media (prefers-reduced-motion: no-preference)`.
  - Lightweight IntersectionObserver `<Reveal>` leaf client component (zero `window.addEventListener("scroll")`, triggers once at `threshold: 0.12`, instant static under `prefers-reduced-motion`).
  - Tactile button press (`active:scale-[0.98]`), smooth image hover scale (`group-hover:scale-[1.03] duration-500`), and subtle frosted glass depth (`backdrop-blur-xl`).
  - Fixed ultra-subtle noise grain overlay (`fixed inset-0 pointer-events-none z-40 opacity-[0.025]`) - never attached to scrolling elements.

---

## 5. Navigation, Global Chrome & UX Architecture

### 5.1 Floating Glass Navbar (`src/components/Navbar.tsx`)
- Single-line floating frosted capsule pinned at top (`top-3`, `max-w-7xl`, height `<= 64px`, `bg-[#131317]/80 backdrop-blur-xl border border-white/10 rounded-full`). Zero scroll event listener.
- **Left:** Refined typographic wordmark `BLEEDING INK` (clean `Bricolage Grotesque` uppercase tight tracking with subtle crimson dot/accent on `INK`).
- **Center (Desktop `>= 1024px`, 5 links + `More` popover):**
  1. `Portfolio` (`/portfolio`)
  2. `Artists` (`/artists`)
  3. `Coverups` (`/coverups`)
  4. `Services` (`/services`)
  5. `Aftercare` (`/aftercare`)
  6. `More` dropdown button (accessible keyboard `Escape` + click-outside menu revealing `Walk-Ins & Flash`, `Pricing`, `Guides`, `Gift Cards`, `FAQ`, `About`, `Contact`).
- **Right:** Subtle phone icon link (with `aria-label` calling `SHOP.phone.display`) + crimson pill CTA **`Book Now`** (`/book`, single canonical CTA label across the nav/hero/footer - no duplicate intent labels!).
- **Mobile (`< 1024px`):** Clean full-screen obsidian slide-over menu drawer with accessible focus trap, `Escape` close, focus restoration, grouped primary/secondary links, live `OpenStatusBadge`, and direct Call + Book buttons.

### 5.2 Floating Mobile Thumb Dock (`src/components/MobileStickyCTA.tsx`)
- Visible `< 768px`, hidden on `/book` and in `@media print`.
- Compact floating frosted pill dock anchored above bottom safe area (`bottom-3 inset-x-4 rounded-full bg-[#131317]/90 backdrop-blur-xl border border-white/12 p-1.5 shadow-2xl`), containing:
  - Compact icon+label `Call` pill (`telLink()`)
  - Compact `Work` link (`/portfolio`)
  - Primary crimson `Book Now` pill (`/book`)
- Zero `window.addEventListener("scroll")`. Footer retains clean bottom clearance on mobile so nothing is ever occluded.

### 5.3 Architectural Footer (`src/components/Footer.tsx`)
- Minimal, well-proportioned dark footer separated by a `1px` top hairline (`border-white/10`).
- 4-column desktop grid collapsing cleanly on mobile:
  1. Studio identity, Johnstown Galleria address, tap-to-call phone, Google Maps directions link.
  2. Live `OpenStatusBadge` + crisp monospace hours table.
  3. Organized 2-column `Explore` links (all 14 routes).
  4. Social links (`Instagram`, `Facebook`, `Threads`) + direct `Book Now` link.
- Bottom bar: copyright on left, preserved memorial tagline (`SHOP.memorialTagline`, `LONGLIVEMYBRUDDAS`) rendered respectfully on right.

---

## 6. Page-by-Page Redesign Blueprint

### 6.1 Home Page (`src/app/page.tsx`) - Zero Repeated Layout Families
Every section uses a distinct layout family, with **at most 3 eyebrows across the entire page** (strictly `<= ceil(sections / 3)`):

1. **Asymmetric Split Photo Hero (`min-h-[min(90dvh,820px)]`, `pt-24`):**
   - *Left column (55%):* Live `OpenStatusBadge` pill + 2-line display `<h1>` (`Custom Ink. Built to Stay.`) + concise 1-sentence subtext (`Custom black-and-grey realism, coverups, and color work at the Johnstown Galleria. Free consultations, walk-ins welcome.`) + primary crimson pill **`Book Now`** (`/book`) + secondary ghost pill **`View Portfolio`** (`/portfolio`). (Max 4 stack elements, zero blood drops, zero taglines underneath CTAs.)
   - *Right column (45%):* Editorial 3-photo asymmetric collage featuring real WebP tattoos (`leopard-sleeve`, `joker-mask-leg`, `pinhead-coverup-forearm`) in clean `rounded-2xl` frames with subtle `1px` border highlights (zero text pills overlaid on photos!). Collapses cleanly beneath hero copy on mobile as a 3-tile horizontal showcase strip.
2. **Quiet Studio Facts Strip (Horizontal Hairline Band):**
   - 4 clean typographic stat/policy items separated by subtle vertical hairlines (no card boxes): `Johnstown Galleria` (Location) / `$65 Deposit` (Applies to tattoo) / `Free Consults` (Walk-ins Tue-Sat) / `18+ Valid ID` (Strict policy).
3. **Asymmetric 5-Piece Bento Portfolio Showcase:**
   - Curated 5-piece editorial Bento grid (1 large 2x2 anchor tile `leopard-sleeve` + 4 varied tiles `joker-mask-leg`, `pinhead-coverup-forearm`, `floral-lilies-fineline`, `cherub-skeleton-hand`) with clean captions *below* or in a smooth hover bar, zero badges pasted over the artwork, and link to `/portfolio`.
4. **Coverup Specialty Split Spotlight (Editorial Feature):**
   - Left: high-impact `pinhead-coverup-forearm` + `skull-hand-piece` stacked duo; Right: concise coverup specialty statement + key reality points + direct CTA to `/coverups` (readiness checker) and `/book?service=coverups`.
5. **Services Index (Clean Horizontal Hairline List - NOT 3 Equal Cards!):**
   - Interactive/hoverable editorial list rows (`Custom Tattoos`, `Coverups`, `Color Work`, `Free Consultations`) showing service title, 1-line summary, monospace starting price + duration, and subtle thumbnail preview + arrow link to `/book?service=...`. Links to `/services` and `/pricing`.
6. **Resident Artists Editorial Duo (2-Column Asymmetric Profile Cards):**
   - Large studio portrait card for **Isiah Jackson** (Owner & Lead Artist, specialties, link to `/artists/isiah-jackson` + direct booking) paired cleanly with **Courtney Fetzer** (Apprentice Artist, clean monographic card with transparent portfolio-building note).
7. **Client Reviews Row (`Reviews.tsx`):**
   - Cohesive obsidian cards with crisp subtle borders, verified Google rating header when live (or transparent demo badge when awaiting GBP), short 3-line quotes with clean typographic quotes, and Google review CTA when configured.
8. **Live Studio Feed (`InstagramFeed.tsx`):**
   - Tight 6-photo edge-to-edge rounded gallery strip (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3`) showing 6 unique real photos with subtle hover caption reveal and `@ibleedink_600` link.
9. **Visit & Directions Split Band:**
   - Left: Galleria address, hours, clickable phone, `Get Directions` + `Book Now` pills; Right: dark-styled rounded Google Maps embed (`rounded-2xl border border-white/10`, subtle CSS dark-mode map filter `grayscale(0.35) invert(0.92) hue-rotate(180deg) contrast(0.95)` so the map blends seamlessly into the obsidian canvas!).

### 6.2 Portfolio (`src/app/portfolio/page.tsx` + `PortfolioGrid.tsx` + `PortfolioLightbox.tsx`)
- Clean compact editorial page header (no giant 60vh hero pushing tattoos off-screen!).
- **Dual Filter Bar:**
  - Primary pill filter row: **Style** (`All (15)`, `Black & Grey`, `Blackwork`, `Color`, `Coverup`, `Fine Line`) synced with `?style=`.
  - Secondary compact filter row: **Body Placement** (`All Placements`, `Arm`, `Hand`, `Leg`, `Neck`) synced with `?placement=` (normalized from piece placement strings: Forearm/Upper arm -> `Arm`, Thigh/Ankle -> `Leg`, Hand -> `Hand`, Neck -> `Neck`), plus auto-surfacing Artist filter when 2+ artists have pieces.
- **Gallery-First Cards (`PortfolioCard.tsx`):** Full-bleed `rounded-2xl` 1:1 `<OptimizedPhoto>` with **zero overlay tags/buttons pasted on top of the ink**; crisp title, single monospace meta line (`Black & Grey / Upper arm / 6x12"`), and clean tap-to-zoom affordance.
- **Frosted Full-Bleed Lightbox (`PortfolioLightbox.tsx`):** Deep obsidian `backdrop-blur-2xl` overlay, keyboard (`Escape`, `ArrowLeft`, `ArrowRight`) + touch swipe support, full-resolution artwork on left/top, clean metadata + **`Book Similar Piece`** pill CTA (`/book?artist=...&style=...&ref=...`) + Instagram link on right/bottom.

### 6.3 Progressive 3-Step Booking Wizard (`src/app/book/page.tsx` + `ConsultationForm.tsx`)
- Preserves the exact `submitConsultation` server action contract, `FormData` field names, honeypot, Turnstile (`<TurnstileField action="consultation" />`), GlossGenius hybrid tab toggle (`<GlossGeniusEmbed />`), `localStorage` draft save/restore, and URL query pre-fill (`?service=coverups&artist=...&style=...&ref=...`).
- **Desktop Layout:** Clean 2-column split (`lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)] gap-10`): left holds the sleek elevated obsidian wizard card; right holds a sticky studio expectations & `$65` deposit summary rail.
- **3 Progressive Steps (with clickable step indicator + smooth Back/Next + per-step validation so errors catch early):**
  1. **Step 1 - Your Piece:**
     - Coverup toggle card (*"Covering or reworking an existing tattoo?"* - expands existing-tattoo photo tip automatically when checked or when arriving from `/coverups`).
     - Visual selectable **Size cards** (`Small`, `Medium`, `Large`, `XL / Sleeve`, `Not sure yet`) with inch guides.
     - Tap-to-select **Placement pills** (`Forearm`, `Upper Arm`, `Shoulder`, `Chest`, `Back`, `Ribs`, `Leg`, `Wrist`, `Neck`, `Other`).
     - Tattoo description textarea (`idea`, min 20 chars with live character counter).
     - Modern drag-and-drop / tap **Reference Photo Uploader** (up to 3 photos, client-side compressed JPEG previews with remove button).
  2. **Step 2 - Artist & Timing:**
     - Visual selectable **Artist cards** (`No preference`, `Isiah Jackson` with studio portrait avatar, `Courtney Fetzer` with monogram).
     - `First tattoo?` segmented pill toggle (`No`, `Yes`, `First time here`).
     - Optional preferred timeframe input (`dates`).
  3. **Step 3 - Contact & Review:**
     - `Name`, `Phone`, `Email`, optional `Instagram handle`.
     - Compact summary recap strip of selected piece + artist + photo count + explicit `$65` non-refundable deposit policy notice.
     - `<TurnstileField />` + full-width crimson **`Send Consultation Request`** pill submit button.
- Note: All form fields stay serialized into the single `FormData` submitted to `submitConsultation` (no hidden/unmounted values dropped!).

### 6.4 Inner Pages (Unified Editorial Obsidian Architecture)
All remaining pages share a crisp compact `<PageHeader>` (`pt-28 pb-10`, left-aligned `Bricolage Grotesque` headline, optional concise intro, integrated `<Breadcrumbs>` - replacing the old 44vh centered blood-drop compact hero so primary content starts immediately above the fold!):
- **`/artists` & `/artists/[slug]`:** Modern resident profile cards using `<OptimizedPhoto>`, clean bio/specialties split, direct `Book with Isiah` pill, and gallery grid of their work.
- **`/coverups`:** Compact header, Isiah's verified coverup duo in clean gallery framing, upgraded dark obsidian `CoverupReadinessChecker` (scoped `aria-live`, pill buttons, visual verdict card), 4-pillar horizontal/2x2 layout, clean `<details>` FAQ accordion, and booking CTA.
- **`/aftercare`:** Compact header, upgraded obsidian `AftercareTracker` (date picker + rounded quick-select pills + glowing active stage card + **`Print 1-Page Care Sheet`** pill), streamlined 7-section care guide with clean anchor nav, and **100% preserved 1-page US Letter `@media print` sheet** (black on white, tested in Chromium).
- **`/services` & `/pricing`:** Clean editorial rows/cards with monospace starting prices (`From $150`, `From $180`, `From $250`, `Free`), deposit callout card, and direct `/book?service=...` links.
- **`/flash` & `/gift-cards`:** Live `OpenStatusBadge` bar, clean walk-in guide + 4 fine-line/blackwork inspiration cards on `/flash`; tactile digital-card visual mockup (pure typographic certificate card, no fake checkout!) + in-studio pickup details + env-gated online e-gift CTA on `/gift-cards`.
- **`/guides` & `/guides/[slug]`:** Editorial article index cards + readable `65ch` long-form typography with sticky desktop TOC sidebar on `/guides/[slug]`.
- **`/contact`, `/faq`, `/about`, `/legal`, `not-found.tsx`:** Unified obsidian surfaces, dark-themed high-contrast inputs (`.form-input` styled for obsidian with crisp `border-white/15`, `#1B1B22` fill, `#F4F4F6` text, `#90909C` placeholder), sleek FAQ accordions with Phosphor `Plus` rotation icon, and clean 404 screen.

---

## 7. Technical & Documentation Updates

1. **Dependency:** Add `@phosphor-icons/react` (single production UI icon dependency, tree-shaken). Verify `.open-next/worker.js` stays well under Cloudflare Workers' 3 MiB gzipped limit (`~1.20–1.25 MiB` expected).
2. **`AGENTS.md` Update:** Update `AGENTS.md` to document the new **Obsidian Atelier** design system (Tailwind v4 semantic tokens in `globals.css`, `Bricolage Grotesque` + `Plus Jakarta Sans` + `JetBrains Mono`, `@phosphor-icons/react`, obsidian palette, and deletion of legacy inline-style / Anton / Permanent Marker rules).
3. **Backward-Compatible Tests & Smoke Checks:**
   - Keep all 60 existing Vitest unit tests green (update any test only if a deliberate copy/token change requires it, and add unit tests for the new `/portfolio` placement normalization helper + `/book` 3-step validation helper).
   - Keep all 29 routes/assets in `scripts/selftest-demo.py` passing (updating any old hero-text substring check if hero headline copy changes).
4. **Files to Delete (Legacy Cleanup):**
   - `src/components/HeroBackdrop.tsx` (old blood-drop SVG stencil)
   - `src/components/TattooSVG.tsx` (unused SVG tattoo fallback)

---

## 8. Left to the Builder (Implementation Discretion)

- Exact spacing tweaks, responsive Tailwind utility combinations, and animation durations (within `200ms–500ms` cubic-bezier and full `prefers-reduced-motion` support).
- Decomposition of the 3-step `/book` wizard into clean subcomponents (e.g. keeping `ConsultationForm.tsx` readable and modular).
- Exact copy refinements within the zero-em-dash, single-source-of-truth (`constants.ts`), and honest-studio-voice constraints.
- OG image PNG regeneration (`public/og/*.png`) is optional in this phase: existing raster `1200x630` PNGs remain valid and fast, or can be refreshed cleanly to match the new obsidian palette in a quick Python Pillow pass if desired.

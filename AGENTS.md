# Bleeding Ink Tattoo - Agent Guide

Marketing and booking website for Bleeding Ink Tattooing at Johnstown Galleria, 500 Galleria Dr, Johnstown, PA 15904. Built with Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 ("Obsidian Atelier" design system). Deployed to `bleedinginktattoo.com`.

## Technology Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router) |
| UI Library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 (`@theme` semantic tokens in `src/app/globals.css`) |
| Fonts | `next/font/google` - **Bricolage Grotesque** (display) + **Plus Jakarta Sans** (body) + **JetBrains Mono** (specs) |
| Icons | `@phosphor-icons/react` (`weight="regular"` globally; `/dist/ssr` in Server Components) |
| Testing | Vitest 3 (`npm test`) |
| Linting | ESLint 9 + `eslint-config-next` |
| Hosting / Build | Cloudflare Workers via `@opennextjs/cloudflare` + Wrangler (`npm run build`, `npm run preview`, `npm run deploy`) |

## Project Structure

```
src/
├── app/                # Pages and layouts (24 routes)
│   ├── layout.tsx      # Root layout - fonts, grain overlay, metadata, JSON-LD schema
│   ├── page.tsx        # Home page
│   ├── artists/
│   ├── portfolio/
│   ├── services/
│   ├── coverups/
│   ├── flash/
│   ├── pricing/
│   ├── gift-cards/
│   ├── aftercare/      # Includes 1-page US Letter @media print sheet
│   ├── guides/
│   ├── contact/
│   ├── faq/
│   ├── about/
│   ├── legal/
│   ├── book/           # Consultation form + optional GlossGenius embed
│   ├── globals.css     # Tailwind v4 @theme tokens + shared pill/form/print CSS
│   └── not-found.tsx   # 404 page
├── components/         # Shared React components (Server + Client leaves)
├── data/               # Artists, portfolio, services, FAQs, guides
├── lib/                # Utilities, hours, reviews, IG, server actions
│   ├── constants.ts    # Obsidian Atelier color tokens + shop policies (single source of truth)
│   └── utils.ts
└── types/              # TypeScript types
public/
├── images/             # Studio + portfolio WebP/JPEG photos
├── og/                 # 1200x630 raster PNG OpenGraph images
└── icons/              # Favicon + app icons
tests/                  # Vitest unit & data-integrity suites
```

## Build, Test, and Development Commands

```bash
npm run dev        # Dev server on localhost:3009
npm run build      # Production Next.js build
npm run typecheck  # TypeScript check (tsc --noEmit)
npm run lint       # ESLint check
npm test           # Vitest suite (vitest run)
npm run build:cf   # OpenNext Cloudflare Workers build
```

## Known Pitfalls

- **Tailwind v4 + lightningcss + Windows**: First `next dev` against a fresh project may fail with `node process exited with exit code: 0xc0000142` (Turbopack lightningcss worker DLL init failure). Workaround: use `npx next build && npx next start` for local verification instead of `next dev`.
- **No `global-error.tsx`**: Next 16 App Router is incompatible.
- **No `<html>` wrappers in `not-found.tsx`**: only `<div>` content.
- **Next lint quirks**: `next lint` removed in Next 16; `npm run lint` runs plain `eslint`.
- **Phosphor icons RSC safety**: Always import from `@phosphor-icons/react/dist/ssr` in Server Components and from `@phosphor-icons/react` in `"use client"` components.

## Code Style Guidelines - Obsidian Atelier

### Styling Pattern (Tailwind v4 Semantic Tokens)

The legacy inline `style={{}}` pattern, `Anton` / `Permanent Marker` / `Inter` fonts, and alternating bone-white (`#F5F1E8`) / ink-black (`#0A0A0A`) bands are **retired**.

All new and updated UI uses **Tailwind CSS v4** utility classes backed by the `@theme` tokens in `src/app/globals.css`, plus shared component classes (`.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.form-input`, `.grain-overlay`, `.animate-fade-up`, and `@media print` `.print-care-*` rules).

### Color Tokens (`src/app/globals.css` + `src/lib/constants.ts`)

| Token | Hex / Value | Usage |
|-------|-------------|-------|
| `bg-canvas` / `CANVAS` | `#0B0B0E` | Primary obsidian page background |
| `bg-surface` / `SURFACE` | `#131317` | Elevated cards, form panels, modals |
| `bg-surface-raised` / `SURFACE_RAISED` | `#1B1B22` | Interactive hover states, inputs, chips |
| `text-ink-primary` / `INK_PRIMARY` | `#F4F4F6` | Headings, primary copy, active labels |
| `text-ink-secondary` / `INK_SECONDARY` | `#A1A1AA` | Body paragraphs, descriptions, helper text |
| `text-ink-muted` / `INK_MUTED` | `#90909C` | Captions, metadata, placeholders |
| `bg-accent` / `ACCENT` | `#DC2626` | Primary solid CTA fills (`#FFFFFF` text) |
| `bg-accent-hover` / `ACCENT_HOVER` | `#B91C1C` | Primary CTA hover fill |
| `text-accent-text` / `ACCENT_TEXT` | `#F87171` | Accent text, active links, validation errors |
| `text-status-open` / `STATUS_OPEN` | `#34D399` | Live "Open now" semantic indicator only |

### Typography

- `font-display` -> **Bricolage Grotesque** (weights `600`, `700`, `800`) - hero/page headlines and wordmark (`leading-[1.05]`, tight negative tracking)
- `font-body` -> **Plus Jakarta Sans** (weights `400`, `500`, `600`, `700`) - body text (`max-w-[65ch]`, `leading-relaxed`), navigation, forms
- `font-mono` -> **JetBrains Mono** (weights `400`, `500`) - concise tabular specs (hours, `$65` deposit figures, dimensions, dates)

### Shape, Motion & Icon Rules

- **Shape consistency**: `rounded-2xl` (media containers, cards, modals), `rounded-xl` (inputs, dropzones, compact callouts), `rounded-full` (pill CTAs, filter chips, status badges, floating navbar & mobile dock).
- **Icons**: `@phosphor-icons/react` (`weight="regular"` globally). Do not hand-roll SVG UI icons.
- **Motion**: Zero `window.addEventListener("scroll", ...)` listeners anywhere. Use `<Reveal>` (`IntersectionObserver`) and CSS transitions gated by `prefers-reduced-motion`.
- **Copy**: Avoid decorative em-dashes (`—`) in UI copy; use clean hyphens `-`, commas, or periods.
- **Single source of truth**: Deposit amount (`$65`, `DEPOSIT_MIN`), `POLICIES`, and `SHOP` business info live ONLY in `src/lib/constants.ts`. Never hardcode.

### Responsive Design

Mobile-first Tailwind responsive utilities (`sm:`, `md:`, `lg:`) with zero horizontal overflow down to `320px`. Mobile visitors (< 768px) get the floating `<MobileStickyCTA />` pill dock (hidden on `/book` and print).

## Content & Business Data

All editable content lives in `src/data/` and `src/lib/constants.ts`:
- `SHOP`: Bleeding Ink Tattooing, Owner Isiah Jackson, Johnstown Galleria (`500 Galleria Dr, Johnstown, PA 15904`), `(215) 980-1386`, Closed Sun & Mon, Tue-Sat 11:00 AM - 7:00 PM, `$65` minimum non-refundable deposit.
- **Artist roster**: Isiah Jackson (Owner & Lead Artist), Courtney Fetzer (Apprentice).

## Security Considerations

- Form submissions use Next.js server actions with honeypot + Turnstile support; Resend API key never reaches the client.
- External links use `target="_blank"` with `rel="noopener noreferrer"`.
- Google Maps embed uses `referrerPolicy="no-referrer-when-downgrade"`.

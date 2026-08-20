# Design System Master File — Elegant Retreat

> **LOGIC:** When building a specific page, first check `design-system/elegant-retreat/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file. If not, strictly follow the rules below.

**Project:** Elegant Retreat — single-page resort website (Next.js App Router + Tailwind v4)
**Category:** Hospitality / nature resort
**Direction:** premium, calm, nature-inspired, editorial. NOT a SaaS dashboard, NOT a generic hotel template.

> Generated with the ui-ux-pro-max skill, then overridden with the client brief's
> palette (forest green / cream / beige / stone / gold) and a luxury serif pairing.
> The skill's UX rules (contrast 4.5:1, 44px targets, visible focus, reduced motion,
> sticky-nav scroll padding, modal escape routes, no emoji icons) are retained.

---

## Tokens (source of truth: `src/app/globals.css`)

### Color

| Role | Token | Hex | Notes |
|------|-------|-----|-------|
| Page background | `bg-cream-100` | #F6F1E7 | default body |
| Light surface | `bg-cream-50` | #FBF9F4 | alternate sections, cards |
| Beige surface | `bg-sand-100` | #E8DFD0 | warm alternate section |
| Border / divider | `border-stone-200` | #D6CFC2 | |
| Primary text | `text-charcoal` | #1C1A17 | headings/body on light |
| Muted text | `text-stone-600` | #665E53 | 5.7:1 on cream-100, 4.8:1 on sand-100 |
| Nav text | `text-stone-700` | #544D43 | |
| Brand / buttons | `bg-forest-700` | #244333 | cream text on it = 9.7:1 |
| Brand text | `text-forest-600` | #2F5440 | 7.7:1 on cream |
| Dark section | `bg-forest-900` | #132619 | text = cream-50 / sand-200 |
| Accent (decorative) | `gold-400` | #C9A961 | lines, focus ring, icons on dark |
| Accent text on light | `text-gold-700` | #7A5F28 | eyebrows — 5.3:1 on cream |
| Accent text on dark | `text-gold-300` | #E2CFA0 | eyebrows on forest-900 |

Rules: no neon, no heavy gradients (only image overlays), don't make every section dark.

### Typography

- Display: **Cormorant Garamond** (`font-display`) — weights 400/500/600 + italic. Headings, pull quotes, room names, big numbers.
- Body/UI: **Manrope** (`font-sans`) — body 16px/1.6, buttons, labels.
- Eyebrow: `.eyebrow` (12px, 600, uppercase, 0.22em tracking) in gold-700 / gold-300.
- Scale: h1 `text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem]`; h2 `text-4xl sm:text-5xl lg:text-[3.4rem]`; h3 `text-2xl sm:text-3xl`.

### Spacing & layout

- Gutter: `.container-x` (max-w 80rem; px 1.25rem → 2rem → 3rem).
- Section rhythm: `.section-y` (py 5rem → 7rem → 8rem).
- Cards: `rounded-2xl` (or `rounded-3xl` for hero-level panels), `shadow-soft`, hover `shadow-lift` + slight lift (`hover:-translate-y-1`).
- Buttons: pill (`rounded-full`), min-height 44–56px, via `<Button>`.
- Images: `rounded-2xl overflow-hidden`, `next/image` with `sizes`, hover `scale-[1.04]` over 700ms on the image only.

### Motion

- Hover: 200–300ms, `ease-out`.
- Reveal on scroll: `<Reveal delay={n}>` (800ms, `--ease-out-expo`), stagger 60–100ms.
- Respect `prefers-reduced-motion` (already handled by `.reveal`; use `motion-safe:` for anything else).
- Never animate width/height; use transform/opacity only.

---

## Section background plan (alternate for hierarchy)

| # | Section | Background | Heading tone |
|---|---------|------------|--------------|
| 1 | Hero | image + forest overlay | light |
| 2 | Highlights strip | cream-50 panel overlapping hero | dark |
| 3 | About | cream-100 | dark |
| 4 | Features | cream-50 | dark |
| 5 | Rooms | cream-100 | dark |
| 6 | Experiences | forest-900 | light (`onDark`) |
| 7 | Gallery | cream-50 | dark |
| 8 | Dining | cream-100 | dark |
| 9 | Events | sand-100 | dark |
| 10 | Testimonials | cream-50 | dark |
| 11 | Location | cream-100 | dark |
| 12 | Contact | cream-50 | dark |
| 13 | Final CTA | image + overlay | light |
| 14 | Footer | forest-900 | light |

---

## Component contract

- `Button` (`@/components/ui/Button`) — variants `primary | secondary | light | outline-light | ghost`, sizes `sm | md | lg`; pass `href` + `external` for WhatsApp.
- `SectionHeading` — `eyebrow`, `title`, `description`, `align`, `onDark`.
- `Reveal` — scroll reveal wrapper.
- `Logo` (takes `name`/`subtitle` as props — no data import, safe in client components), `SocialIcon`, `WhatsAppIcon` — brand bits.
- `IconCircle` (`size="sm" | "md"`) — the gold-ringed circle behind every Lucide icon. Don't hand-copy its classes.
- Focus ring is global: forest-700 outline + cream-50 halo (≥3:1 on every surface). Never remove outlines.
- Client components receive content as props from `page.tsx` (see Navbar) so `resortData` never ships to the browser.
- WhatsApp links ONLY via `buildWhatsAppUrl(message)` / `whatsappLinkProps(message)` from `@/lib/whatsapp`.
- Phone / email / maps links ONLY via `telHref`, `mailtoHref` from `@/lib/links` and `resortData.location.*`.
- All copy and images come from `resortData` (`@/data/resortData`). No hard-coded contact details in components.

## Pre-delivery checklist

- [ ] No emoji as icons (Lucide only; decorative icons `aria-hidden`)
- [ ] Text contrast ≥ 4.5:1 on every background
- [ ] Focus visible on every interactive element (global gold outline)
- [ ] Touch targets ≥ 44px
- [ ] No horizontal overflow at 375 / 768 / 1024 / 1440
- [ ] Reduced motion respected
- [ ] Server components by default; `"use client"` only for Navbar, Gallery lightbox, Reveal

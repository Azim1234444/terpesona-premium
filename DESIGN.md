# DESIGN.md — Terpesona Premium

> Style direction authored from the user's brief, 7 real product photographs, and Pinterest HUSH editorial reference, resolved via `/grill-me` and filtered with `antislop` (During mode).

## Design Read

Reading this as: Editorial gift-box storefront for Malaysian gift buyers (**Terpesona Premium**), in a HUSH-inspired off-white, deep dusty-rose, and 3D liquid-chrome magazine aesthetic, dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

## Brand Identity & Real Contact Data

- **Brand Name:** Terpesona Premium (`Terpesona Premium Gift Box`)
- **Offering:** Curated Malaysian gift sets for Raya, appreciation, weddings/anniversaries, prayer essentials, and travel gifting.
- **Language:** Modern Bahasa Melayu with editorial magazine display typography.
- **Email:** `lubukrezekicentre21@gmail.com`
- **WhatsApp / Phone:** `+60 12-642 5608` (`https://wa.me/60126425608`)
- **Theme:** Fixed editorial light mode (matches the bright boutique gift-box photography and the off-white/dusty-rose HUSH reference; no dark mode toggle needed for a bright editorial storefront).

## Verified Color Palette (WCAG AA Checked via `contrast-check.py`)

Limited to 2 core brand hues (Dusty Rose family + Monochrome Metallic Chrome) + Neutral canvas/ink (R-29):

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--canvas` | `#F6F4F5` | Primary off-white blush-tinted canvas | Base |
| `--ink` | `#111111` | Display headlines, primary text | `17.24:1` on `#F6F4F5` (PASS) |
| `--ink-muted` | `#4B4347` | Secondary editorial copy & captions | `8.74:1` on `#F6F4F5` (PASS) |
| `--rose-band` | `#DC869B` | Dreamy HUSH dusty-rose full-bleed `PILIHAN SET` band | `7.14:1` with `#1E0B10` (PASS), `5.57:1` with `#4A1523` (PASS) |
| `--rose-arch` | `#E8A2B4` | Soft HUSH rose rounded-arch showcase frame | `9.24:1` with `#1E0B10` (PASS), `7.95:1` with `#3D101D` (PASS) |
| `--rose-deep` | `#7E2B41` | Primary pill CTA & active rose buttons | `9.09:1` with `#FFFFFF` (PASS) |
| `--blush-soft` | `#F8E5EA` | Soft blush badge surface | `10.27:1` with `#5C1F30` (PASS) |
| `--plum-ink` | `#5C1F30` | High-contrast badge ink on soft blush | `10.27:1` on `#F8E5EA` (PASS) |
| `--wordmark-pink` | `#E39AAE` | Oversized decorative `TERPESONA` display mark (aria-hidden graphic) | Decorative backdrop |

## Typography (R-06)

- **Hero & Display Headlines (`Syne`, 400 / 700 / 800):** Wide geometric editorial proportions echoing the HUSH reference's bold uppercase `"HADIAH"` over lighter lowercase `"pilihan anda"` weight contrast.
- **Oversized Footer Wordmark (`Outfit`, 900):** Chunky rounded geometric black weight mirroring the sculpted pastel-pink wordmark in the reference.
- **UI & Bahasa Melayu Body Copy (`Plus Jakarta Sans`, 400 / 500 / 600 / 700):** High x-height and open apertures for clean legibility of Bahasa Melayu product lists, RM prices, and forms at all breakpoints.

## Dials & Liveliness Levers

- **ENERGY 3 (Bold):** Magazine-scale hero display typography overlapping a 3D glossy pink-and-chrome gift box, bold full-width dusty-rose band, oversized pink `TERPESONA` display wordmark.
- **RHYTHM 3 (Asymmetric / Mixed):**
  1. Hero: Editorial centered 3D object with z-depth typography + asymmetric lower two-column split.
  2. `PILIHAN SET`: Full-bleed symmetrical 3-card rounded-arch carousel on dusty-rose canvas.
  3. `TENTANG KAMI`: Asymmetric two-column magazine collage (copy left, wireframe-to-3D chrome ribbon top-center, monochrome 3D chrome still-life + square product insets right, oversized `TERPESONA` wordmark).
  4. `KOLEKSI PENUH`: Editorial variable-span catalog grid (flagship featured card + crisp structured cards) leading into a focused direct-order section (`#tempah`) and compact single-row editorial footer.
- **MOTION 3 (Choreographed):**
  - Staggered hero z-depth reveal (`"pilihan anda"` reveals first, then `"HADIAH"` rises from behind the 3D gift box) with a replay control and full `prefers-reduced-motion` support.
  - Scroll-triggered + toggleable **Wireframe-to-3D** chrome ribbon morph in `Tentang Kami`.
  - Smooth directional slide transitions in the `Pilihan Set` carousel.
  - Zero endless floating/pulsing loops (R-19).

## Shape Language & Radius Variation (R-11)

- Rounded arch containers (`rounded-t-[999px] rounded-b-[28px]`) reserved specifically for the `PILIHAN SET` showcase cards (echoing the HUSH arch motif).
- Sharp editorial rectangular frames (`rounded-none` / `rounded-sm`) for magazine collage thumbnails and full catalog photography.
- Pill buttons (`rounded-full`) reserved for primary CTAs and category filter controls, paired with a detached circular `->` button ONLY on the two main section CTAs (R-08).
- Clean `rounded-xl` inputs and `rounded-2xl` modals so controls clearly distinguish themselves from cards and pills.

## R-31 Written One-Line Decisions

- **Color:** Deepened the HUSH dusty-rose band to `#9B3E54` and `#873247` so every white label, badge, and price passes WCAG AA (>= 5.2:1) while preserving the blush-and-chrome editorial character.
- **Layout:** Follows the four-act rhythm of the HUSH reference (Editorial Hero -> Full-Bleed Dusty-Rose Carousel -> Asymmetric Magazine Collage -> Full Collection & Direct Order) so every section serves real catalog browsing and WhatsApp ordering.
- **Typography:** Paired `Syne` display headlines with `Plus Jakarta Sans` UI copy and `Outfit` Black wordmark to reproduce the reference's wide-vs-chunky typographic contrast with crisp Bahasa Melayu legibility.
- **Spacing:** Uses generous structural whitespace around the Hero and Editorial collage to contrast against the tighter, structured rhythm of the 3-card carousel and 7-item collection grid.
- **Cards:** Uses rounded-arch showcase cards inside the dusty-rose band for editorial focus, and variable-hierarchy catalog cards in `Koleksi Penuh` so featured sets carry stronger visual weight.
- **Visual Assets:** Combines all 7 real user-uploaded product photos (for authenticity) with 3 user-approved bespoke 3D chrome/gift-box editorial renders (for clean Hero z-layering and the wireframe-to-3D sculpture).

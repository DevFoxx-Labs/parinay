# VivahPatra — Marriage Biodata Studio · Product Requirements Document

| | |
|---|---|
| Product | VivahPatra (repo: `parinay`) |
| Version | PRD v1.0 · 2026-12-19 |
| Owner | DevFoxx Labs (owner to confirm legal entity name) |
| Status | Phase 1 (MVP studio) in build — see [implementation-plan.md](implementation-plan.md) |

---

## 1. Problem and vision

Families in India still share a **marriage biodata** — a one- or two-page profile — over WhatsApp
and in print. Today people make it in Word, on Canva, or with "biodata maker" sites that offer a
handful of fixed templates. The results look the same, are hard to edit, and often break when a
detail changes.

**Vision:** a creative design studio where anyone can create a biodata that looks like a professionally
designed wedding invitation. The person fills in their details **once**, then freely mixes theme,
layout, border, background pattern, typography, colour palette, photo frame and section style —
seeing every change live — and exports a print-ready A4 PDF.

**Design principle:** *a modular design engine, not a pile of templates.* Every design dimension is
stored independently, so switching the border never touches the layout, and changing the theme
never asks the user to re-enter data.

## 2. Goals and success metrics

| Goal | Metric (Phase 1 target) |
|---|---|
| Users finish a biodata | ≥ 60 % of sessions that start the studio reach *Preview & Export* |
| Users love the design freedom | ≥ 3 design dimensions changed per finished biodata (median) |
| Output is print-quality | 0 clipped/overflowing pages in exported PDFs (overflow warning shown before export) |
| Fast on mid-range phones | Studio LCP ≤ 2.5 s, INP ≤ 200 ms on mobile 4G (p75) |
| Trust | 0 personal data leaves the device in Phase 1 (no accounts, no trackers) |

**Non-goals (Phase 1):** matchmaking, profile search, chat, payments, accounts/cloud sync, AI writing,
background removal. These are listed in §12 for later phases.

## 3. Users and personas

| Persona | Need | Implication |
|---|---|---|
| **Aditi, 27, software engineer** — making her own biodata | Modern, elegant look; fast editing on phone | Live preview, mobile-first editor, modern layouts |
| **Rajesh ji, 58, father** — making it for his son | Traditional look; Hindi labels; simple steps | Big tap targets, Hindi option, step-by-step wizard, no jargon |
| **Neha, 31, cousin who "is good at design"** | Fine control over fonts, colours, borders | Advanced controls hidden behind "Customise", per-role colour editing |
| **Recipient family** (reads the PDF on WhatsApp) | Readable, printable, not gaudy | Contrast checks, A4 print fidelity, readable font sizes |

## 4. Information architecture (matches the reference screen)

Top bar (all pages): **Logo "VivahPatra · Marriage Biodata Studio"** · Home · Templates · Design Studio ·
Inspiration · My Designs · **Save** · **Download PDF** · **Share** · profile menu.

Studio = three panes on desktop (≥ 1280 px):

```
┌───────────────┬──────────────────────────────┬──────────────────────────────┐
│ Step navigator│  Option panel                │  Live A4 preview             │
│ 1 Personal  ✓ │  (form fields for steps 1–4, │  page 1/2 · zoom · fit ·     │
│ 2 Education ✓ │   option galleries for 5)    │  compare · full screen       │
│ 3 Family    ✓ │                              │                              │
│ 4 Lifestyle ✓ │  Themes [All|Traditional|…]  │                              │
│ 5 Design ──── │  Borders & Frames  View all→ │                              │
│   Themes      │  Backgrounds       View all→ │                              │
│   Layouts     │  Patterns          View all→ │                              │
│   Borders…    │                              │                              │
│ 6 Preview     │                              │                              │
└───────────────┴──────────────────────────────┴──────────────────────────────┘
```

Tablet (768–1279 px): step navigator collapses to a horizontal step bar; option panel + preview side by side.
Phone (< 768 px): one pane at a time with a sticky **Edit | Preview** switch and a bottom step bar.

Other pages: **Home** (value, how it works, start CTA) · **Templates** (all themes, filter by collection,
"Use this") · **Inspiration** (complete sample biodatas rendered live; "Start with this design") ·
**My Designs** (saved versions, favourite, duplicate, rename, delete, compare, open) · **Privacy & Legal**.

## 5. User journeys

### 5.1 First-time creator (happy path)
1. Home → **Create your biodata** (note under the button: "By continuing you agree to the Terms and Privacy Notice. Your details stay on this device.").
2. Studio opens on **Step 1 Personal Details** with the default theme (Royal Burgundy) already showing
   sample placeholders in the preview, so the user immediately sees what they are building.
3. User types; each field updates the preview live. Empty fields are simply not shown on the biodata.
4. Steps 2–4 (Education & Career, Family, Lifestyle & Preferences). Steps show ✓ when their key fields are filled; users may jump to any step at any time (no forced order).
5. **Step 5 Design Studio**: pick a theme (one click applies layout + border + pattern + fonts + palette +
   photo frame + section style). Then refine any single dimension through the sub-navigation.
6. **Step 6 Preview & Export**: overflow check, contrast check, then *Download PDF* (A4, print-ready) or *Save*.

### 5.2 Start from inspiration
Inspiration → choose a sample → **Start with this design** → studio opens with that design and the
user's existing details (sample details are never copied into the user's profile).

### 5.3 Try variations and compare
Save version A ("Traditional") → change theme → save version B ("Modern") → **Compare** shows A and B side by side →
open the winner → export.

### 5.4 Share a look with a relative
**Share** creates a link that carries **only the design settings** (no name, photo or personal details),
so a cousin can open the same look and fill in their own details. Native share sheet on mobile; copy link on desktop.

## 6. Functional requirements

Priority: **P0** = Phase 1 must-have · **P1** = Phase 1 if time allows · **P2** = later phase.

### 6.1 Biodata content (Steps 1–4)
| ID | Requirement | P |
|---|---|---|
| C-1 | Personal: full name, tagline/quote, date of birth (age auto-calculated), height, location, marital status, mother tongue, religion/community (optional), complexion (optional), photo | P0 |
| C-2 | Birth details (optional block): time & place of birth, rashi, nakshatra, gotra, manglik | P0 |
| C-3 | Education & career: highest education, college, profession, organisation, annual income (free text), work location | P0 |
| C-4 | Family: father + occupation, mother + occupation, siblings, family type, family values, native place | P0 |
| C-5 | Lifestyle & preferences: diet, hobbies, languages known, about me, partner preferences | P0 |
| C-6 | Contact: phone, email, address (optional — warns that contact details will be printed) | P0 |
| C-7 | Every field optional except full name; empty fields and empty sections are hidden on the document | P0 |
| C-8 | Biodata language: **English** or **हिन्दी** labels (values are typed by the user in any language) | P0 |
| C-9 | Section visibility & order toggles (show/hide a whole section) | P1 |
| C-10 | Custom fields ("Add a detail") | P2 |
| C-11 | Up to three photos (gallery layout L16) | P2 |

### 6.2 Design engine (Step 5)
Every dimension is independent and stored in one `BiodataDesign` object (see §8).

| ID | Dimension | Phase 1 catalogue | Customisation | P |
|---|---|---|---|---|
| D-1 | **Themes** (presets of all dimensions) | 31 themes in 6 collections: Traditional, Floral, Modern, Luxury, Cultural, Artistic | filter by collection, search, one-click apply | P0 |
| D-2 | **Layouts** | L01 Classic Centered · L02 Two Column · L03 Sidebar Profile · L04 Portrait Focus · L05 Royal Arch · L06 Floral Frame · L07 Editorial Magazine · L08 Detailed Multi-page (2 pages) | — | P0 |
| D-3 | **Borders & frames** | 18: single line, double gold, rounded, dashed, dotted, floral corners, botanical vine, lotus corners, paisley, mandala, Mughal arch, temple pillars, peacock feather, scalloped, filigree, beaded, geometric heritage, corner brackets | colour, thickness, opacity, inner spacing | P0 |
| D-4 | **Background patterns** | 14: plain, paisley, mandala, floral, lotus, jaali, damask, kolam, art-deco, minimal dots, diagonal lines, gold dust, starry night, parchment | colour, opacity, scale | P0 |
| D-5 | **Backgrounds** (page surface) | 8: ivory texture, lotus wash, watercolor floral, mandala art, parchment, sky bloom, linen, plain | — | P1 |
| D-6 | **Typography** | 10 pairs T01–T10 (incl. 4 Devanagari pairs) + heading/body size sliders | live preview text; Hindi biodata only offers Devanagari-capable pairs | P0 |
| D-7 | **Colour palettes** | 22 palettes, each with 11 roles (page bg, card bg, heading, text, secondary text, accent, text-on-accent, border, ornament, section-heading bg, section-heading text) | edit any role, **reset to theme**, **WCAG contrast check** with warning | P0 |
| D-8 | **Photo frames** | 9: circle, oval, rectangle, rounded, arch, ornamental, floral, scalloped, polaroid | size S/M/L, ring colour, ring thickness, soft shadow | P0 |
| D-9 | **Section styles** | heading: plain / underline / strip / ornamental · divider: solid / double / dotted / floral · info layout: label-value / two-column / icon+value · background: transparent / card / tint · corners: square / rounded · spacing: compact / normal / spacious | 6 ready-made section presets + per-option control | P0 |
| D-10 | **Ornaments & accents** | title ornaments (toran/bells, lotus, simple flourish, none), divider flourish | on/off | P1 |
| D-11 | **Quick variations** | under the theme grid: 4 one-click variations of the current theme (Floral · Mandala · Double gold · Minimal) | — | P0 |
| D-12 | **Undo / redo** for design changes | ≥ 30 steps, Ctrl+Z / Ctrl+Shift+Z | — | P0 |
| D-13 | **Compatibility rules** | Hindi ⇒ Devanagari fonts; dark palettes ⇒ light text check; arch layout ⇒ arch/ornamental frame suggested | automatic + warnings, never silently blocked | P0 |

### 6.3 Preview & export
| ID | Requirement | P |
|---|---|---|
| E-1 | Live A4 preview (210 × 297 mm) re-renders within one frame of an edit | P0 |
| E-2 | Zoom 50–150 %, **Fit**, full screen, page switcher for multi-page layouts | P0 |
| E-3 | **Overflow detection**: if content does not fit a page, show a warning with fixes (compact spacing, smaller body text, multi-page layout) | P0 |
| E-4 | **Download PDF** — browser print to A4 with exact colours (`print-color-adjust: exact`), no margins, only biodata pages printed | P0 |
| E-5 | Download PNG/JPG image for WhatsApp | P2 (needs rasteriser dependency — owner OK) |
| E-6 | Server-side PDF generation (pixel-identical, no print dialog) | P2 |

### 6.4 Save, compare, share
| ID | Requirement | P |
|---|---|---|
| S-1 | Autosave of the working draft on this device | P0 |
| S-2 | **Save** as a named version (profile + design snapshot); list in *My Designs* | P0 |
| S-3 | Favourite, rename, duplicate, delete (with confirmation dialog), open | P0 |
| S-4 | **Compare** two saved versions side by side | P0 |
| S-5 | **Share design link** — design settings only, no personal data; validated on open | P0 |
| S-6 | "Clear all my data from this device" | P0 |
| S-7 | Accounts + cloud sync across devices | P2 |

## 7. UX principles (why users will love it)

1. **Show, don't ask.** The preview is never empty: until the user types, it shows soft placeholder text in the chosen design.
2. **Progressive disclosure.** Themes first (one click = complete look). Individual dimensions only when the user wants to refine. Advanced sliders sit behind "Customise".
3. **Visual choices, not names.** Every option is a rendered thumbnail (real border, real pattern, real font sample), never a dropdown of names.
4. **Nothing is lost.** Autosave, undo/redo, versions, and theme changes never touch the user's details.
5. **Guard rails, not walls.** Contrast and overflow are warned about with a one-click fix; the user stays in control.
6. **Culturally respectful.** Regional collections are *design* collections, never assumptions about religion or community. Religion, caste, complexion and horoscope fields are optional and off the document when empty.
7. **Bilingual.** English / हिन्दी labels on the biodata; Devanagari typography that actually supports the script.
8. **Accessible.** Keyboard-navigable galleries (radio-group semantics), visible focus, labels on icon buttons, 44 px touch targets, `prefers-reduced-motion` respected.

## 8. Data model

```ts
interface BiodataDesign {
  themeId: string; layoutId: LayoutId;
  typography: { pairId: string; headingScale: number; bodyScale: number };
  colors: { pageBg; cardBg; heading; text; secondaryText; accent; border; ornament; sectionHeadingBg };
  paletteId: string;
  border: { styleId: string; width: number; opacity: number; inset: number; color?: string };
  backgroundPattern: { patternId: string; opacity: number; scale: number; color?: string };
  surfaceId: string;                    // page background texture
  photo: { frameId: string; size: 'sm'|'md'|'lg'; ringWidth: number; shadow: boolean };
  section: { heading; divider; infoLayout; background; corners; spacing };
  ornaments: { title: string; divider: boolean };
  language: 'en' | 'hi';
}
```

Profile (`BiodataProfile`) is a flat set of optional strings grouped by section plus a `photoId`.
Saved versions: `{ id, name, favourite, createdAt, updatedAt, profile, design }`. Photos are stored once
per device and referenced by id.

## 9. Non-functional requirements

| Area | Requirement |
|---|---|
| Performance | Core Web Vitals pass on mobile (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1). Initial JS ≤ 170 KB per route. Biodata fonts self-hosted via `next/font`, loaded only on design routes, not preloaded. Thumbnails are lightweight (no full document per tile). |
| Security | Security headers + CSP; no `dangerouslySetInnerHTML` with user data; uploaded photos allow-listed (JPEG/PNG/WebP, ≤ 10 MB), **re-encoded on the device** (strips EXIF incl. GPS location); share links validated against catalogue allow-lists. |
| Privacy (DPDP) | Phase 1 is local-only: profile and photo live in the browser's storage; no analytics, no ads, no third-party scripts, no accounts. Privacy Notice, Terms, Cookie & Storage Policy versioned in one source and served at `/legal` and `GET /api/legal`. |
| Accessibility | WCAG 2.2 AA for the app UI. Biodata contrast warnings below 4.5:1 for body text. |
| Print fidelity | A4 portrait, zero margins, colours exact, page breaks between pages. |
| Browser support | Last 2 versions of Chrome, Edge, Safari, Firefox; Android Chrome; iOS Safari. |
| Responsiveness | Works from 320 px wide. |

## 10. Compliance (DPDP Act 2023 / Rules 2025)

- Phase 1 processes personal data **only on the user's device**; DevFoxx Labs does not receive it. The Privacy Notice says this plainly and lists the browser storage keys.
- Third-party content in the biodata (parents' names, siblings) is entered by the user; the notice reminds them to share only what the family is comfortable sharing.
- When accounts/cloud sync arrive (Phase 3) the full foundation applies: consent ledger, consent screen, rights requests, grievance inbox, retention jobs, breach runbook. Tracked in `docs/known-gaps.md`.
- All legal texts are drafts with placeholders and **need a lawyer's review** before launch.

## 11. Release plan

| Phase | Scope |
|---|---|
| **1 — MVP studio (this build)** | Legal foundation, studio with steps 1–6, 31 themes, 8 layouts, 18 borders, 14 patterns, 10 font pairs, 22 palettes, 9 photo frames, section styles, quick variations, undo/redo, autosave, versions, compare, share-design link, print-to-PDF, Templates, Inspiration, My Designs |
| 2 — Polish & art | Commissioned/AI-generated raster art packs (painted florals, Mughal/temple artwork as in the reference), more themes to 34, layouts L09–L18, PNG export, custom fields, section reorder |
| 3 — Accounts & cloud | Phone-OTP sign-in, cloud save, consent ledger, rights requests, server PDF rendering, shareable view-only biodata links (with expiry + revoke) |
| 4 — Monetisation | Premium art packs, Razorpay, refund policy, invoices |

## 12. Open questions for the owner

1. Legal entity name, registered address, Grievance Officer name/email/phone (placeholders until then).
2. Final brand name/domain: "VivahPatra" (repo name is "parinay") — confirm.
3. Is the product free in Phase 1? (No refund policy needed until payments exist.)
4. Art direction for Phase 2: commission an illustrator, or generate art with AI and curate it?
5. Should the profile menu stay as "Your data on this device" until accounts exist (Phase 3)?

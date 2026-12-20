# Biodata Design Studio

_Last updated: 2026-12-19 · Change log: [2026-12-19 — Phase 1 studio](../../changes/CHANGELOG.md#2026-12-19--phase-1-design-studio-legal-foundation)_

## What it does and why

The studio lets anyone make a marriage biodata that looks professionally designed. You type your details **once**, then change the look as often as you like: theme, layout, border, page background, pattern, fonts, colours, photo frame, ornaments and section style. Each of these is a separate setting, so changing one never resets the others and never touches your details. You see an A4 preview update live and download a print-ready PDF.

## Who uses it

- **The person making the biodata** (often the bride/groom or a parent) — on phone or computer.
- **Relatives** who receive a *design link* — they open the same look and fill in their own details.
- There is **no admin** and **no account** in Phase 1.

## Flow

```mermaid
flowchart LR
  A[Home / Templates / Inspiration] -->|Create / Use this theme / Start with this design| B[Studio]
  B --> S1[1 Personal + photo] --> S2[2 Education & Career] --> S3[3 Family] --> S4[4 Lifestyle & Preferences]
  S4 --> S5[5 Design Studio: 10 tabs]
  S5 --> S6[6 Preview & Export]
  S6 -->|Download PDF| P[Browser print → Save as PDF]
  S6 -->|Save| V[(My Designs on this device)]
  S6 -->|Share design| L[Link with design settings only]
  V -->|Open / Compare| B
```

### Step by step (person making the biodata)

1. **Opens the studio.** Until they type, the preview shows faded sample text in the chosen design, so they see what they are building.
2. **Steps 1–4 — details.** Each keystroke updates the preview. Nothing is required except the name (for download). Empty fields and empty sections do not appear on the biodata. Optional sensitive fields (religion, community, complexion, horoscope) are clearly marked optional. Step 4 warns that contact details will be printed.
3. **Photo.** JPG/PNG/WebP up to 10 MB. The photo is decoded and re-encoded **on the device** (max 900 px, JPEG) — this removes hidden data such as GPS location. Position and zoom sliders set the crop. No photo → initials are shown in the frame.
4. **Step 5 — Design Studio**, ten tabs:
   - **Themes** — 31 complete looks in 6 collections (filter + search). One click changes every design setting but keeps the biodata language. *Quick variations* below show 4 one-click border/pattern alternatives of the current look.
   - **Layouts** — 8 layouts (L01–L08), previewed with your own details. L08 has two pages.
   - **Borders & Frames** — 18 styles in Simple / Ornamental / Heritage groups, plus thickness, opacity, distance from edge, border and ornament colour.
   - **Backgrounds** — 8 page finishes.
   - **Patterns** — 14 patterns + visibility and scale.
   - **Typography** — biodata language (English / हिन्दी) and 10 font pairs. In Hindi only Devanagari-capable pairs are offered and the pair switches automatically. Heading and body size sliders.
   - **Color Palettes** — 22 palettes, each with 11 colour roles. *Edit each colour* opens per-role pickers, *Reset* returns to the palette, and a readability check shows contrast with one-click fixes.
   - **Photo Frames** — 9 frames, size, ring thickness, shadow.
   - **Ornaments & Accents** — title ornament (flourish, lotus, toran & bells, mandala, none) and the section flourish.
   - **Section Styles** — 6 presets, then heading / divider / info layout / background / corners / spacing individually.
5. **Undo / redo** for every design change (toolbar or Ctrl+Z / Ctrl+Shift+Z; slider drags count as one step).
6. **Step 6 — Preview & Export.** Checklist: name filled, photo (optional), *everything fits on the page* (overflow detection, with "Make it fit" which tightens spacing and text size), colours readable. Then **Download PDF**, **Save version**, **Share design**.
7. **Download PDF** opens the browser's print dialog with only the biodata pages (A4, zero margins, exact colours). The PDF file name defaults to "<name> - Marriage Biodata".

### Saving, comparing, sharing

- **Autosave:** the working draft is saved on the device 0.4 s after each change and when the page is closed.
- **Save** stores a named version (details + design) in *My Designs*; if the draft was opened from a version you can *Update* it or *Save as new*. Up to 30 versions.
- **My Designs:** open, download PDF, favourite, rename, duplicate, delete (confirmation dialog), compare.
- **Compare:** any two of {current draft, saved versions} side by side; *Open this one* loads it into the studio.
- **Share design:** a link `/studio?d=<code>` containing **only design settings**. Opening it applies the design to the visitor's own draft and leaves their details untouched. The code is validated against allow-lists on open.
- **Inspiration → Start with this design** and **Templates → Use this theme** work the same way (`?d=` / `?theme=`).

### Web vs phone

- **Desktop (≥ 1024 px):** three panes — step navigator, option panel, live preview — as in the reference design.
- **Tablet / phone:** step chips at the top, design tabs as chips, and a bottom bar with Back · Preview/Back to editing · Next. The preview fills the screen when shown.

## Switches and settings

No feature flags in Phase 1 (nothing server-side to switch off). Header actions: Save, Download PDF, Share, undo/redo, *your data* menu.

## Rules and limits

| Rule | Value |
|---|---|
| Photo types / size | JPEG, PNG, WebP · ≤ 10 MB · re-encoded to ≤ 900 px JPEG |
| Saved versions | ≤ 30 per device |
| Share code | ≤ 4 KB, base64url JSON, every id allow-listed, numbers clamped, colours `#rrggbb` |
| Undo history | 40 steps |
| Field lengths | per field (`maxLength` in `lib/biodata/schema.ts`) |
| Hindi | only font pairs whose heading and body fonts support Devanagari |

## Data stored and for how long (DPDP)

| Key (browser localStorage) | What | Kept until |
|---|---|---|
| `vp.draft.v1` | current details + design | user deletes / clears browser / *Clear all my data* |
| `vp.designs.v1` | saved versions | same |
| `vp.photos.v1` | re-encoded photos | same (unused photos are removed automatically) |

Nothing is sent to a server. *Clear all my data* (footer, profile menu, My Designs) removes all three keys immediately. The Privacy Notice and Cookie & Storage Policy describe this.

## How to test by hand

- [ ] Open `/studio` — faded sample preview shows; type a name — preview shows it, fade disappears.
- [ ] Add a photo, move position/zoom; remove it — initials appear.
- [ ] Step 5: click 3 themes; each changes the whole look, details stay. Undo returns to the previous theme.
- [ ] Change only the border, then only the palette — other settings stay.
- [ ] Switch to हिन्दी — labels become Hindi, font pair switches to a Devanagari pair.
- [ ] Set text colour = card colour → warning appears → *Fix colour* repairs it.
- [ ] Fill every field with long text on L01 → overflow warning → *Make it fit*.
- [ ] Save, change theme, Save as new, Compare both, Open one.
- [ ] Share design → open link in a private window → design applied, no details.
- [ ] Download PDF → print preview shows only A4 pages with colours (enable *Background graphics*).
- [ ] 320 px wide: bottom bar works, preview toggle works.
- [ ] *Clear all my data* → studio is empty again.

## Known limits / open gaps

See [known-gaps.md](../known-gaps.md): G-01 (no PNG export), G-02 (print dialog instead of direct PDF), G-03 (procedural art instead of painted art), G-05 (CSP `unsafe-inline`), G-06 (no browser e2e tests), G-07 (light UI only).

## Key files

- Engine: `lib/design/*` (types, palettes, fonts, catalog, patterns, themes, compose, contrast, sanitize)
- Content model: `lib/biodata/schema.ts`, `steps.ts`, `samples.ts`, `inspirations.ts`
- Stores: `lib/store/{core,studio,designs,photos}.ts`
- Renderer: `components/biodata/{BiodataDocument,BorderArt,motifs,PhotoFrame,Section,Thumbs,Scaled}.tsx`, `biodata.css`
- Studio UI: `components/studio/*` · routes `app/(design)/{studio,templates,inspiration,my-designs}`
- Tests: `tests/design-engine.test.ts`, `tests/biodata.test.ts`

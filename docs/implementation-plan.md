# VivahPatra — Implementation Plan

Companion to [PRD.md](PRD.md). Stack: **Next.js 16.5 (App Router, Cache Components) · React 19.3 ·
Tailwind CSS 4 · TypeScript · Hugeicons (free)**. No other runtime dependency in Phase 1.

## 1. Architecture

```
app/
  layout.tsx                 root: UI fonts (Playfair Display + Inter), header/footer, toasts
  page.tsx                   Home (server component, static)
  legal/ + legal/[slug]/     Privacy & Legal pages (static, from one JSON source)
  api/legal/ + [slug]/       GET JSON of the same notices (for future mobile app)
  (design)/layout.tsx        loads the 14 biodata font families (no preload) — only on design routes
  (design)/studio/           the Design Studio (client island inside a static shell)
  (design)/templates/        theme gallery
  (design)/inspiration/      complete sample biodatas
  (design)/my-designs/       saved versions, compare
content/legal/*.json         versioned notices (EN + HI privacy), placeholders filled from config
lib/
  site-config.ts             company + grievance details from env, marked placeholders otherwise
  legal.ts                   notice loader + placeholder rendering
  biodata/                   types, labels (en/hi), field schema per step, sample profiles, age calc
  design/                    the modular design engine (pure, unit-tested):
    palettes · fonts · layouts · borders · patterns · surfaces · photo-frames · section-styles
    themes (presets) · compose (apply theme / variations / resolve CSS vars) · contrast · share-codec
  store/                     tiny external stores (useSyncExternalStore) persisted to localStorage:
    studio-store (draft + undo/redo) · designs-store (versions) · photo-store
components/
  ui/                        Icon, Button, Dialog (native <dialog>), Toast, Slider, Segmented, Field
  site/                      SiteHeader, SiteFooter, Logo
  biodata/                   BiodataDocument (all layouts), PageFrame (border SVG), PatternLayer,
                             PhotoFrame, Section, Ornaments (SVG art)
  studio/                    StudioShell, StepNav, steps/*, design panels, PreviewPane, ExportBar
tests/*.test.ts              node --test (Node 24 strips TS types natively)
```

**Key decisions**

| Decision | Why |
|---|---|
| Design engine is pure TypeScript data + functions | Same engine will drive the mobile app and server PDF later; easy to unit-test |
| Ornaments, borders and patterns are procedural SVG | Crisp at any zoom and in print, recolourable from the palette, zero image weight. Painted raster art packs come in Phase 2 |
| A4 page rendered at 794 × 1123 CSS px and scaled with `transform` | One layout for preview, thumbnails and print; print uses the same DOM |
| PDF via `window.print()` + print CSS | No dependency, vector text in the PDF, works offline. Server rendering is Phase 3 |
| localStorage persistence, photo re-encoded to JPEG ≤ 900 px | Local-only privacy promise; re-encoding strips EXIF/GPS and keeps storage small |
| Biodata fonts only in the `(design)` route group | Keeps Home and Legal pages lean (web-performance rule) |
| Light UI theme only (fixed `color-scheme: light`) | The studio is a print-design surface; dark mode would misrepresent print colours. Logged as a gap for the app chrome |

## 2. Work breakdown (Phase 1)

| # | Work item | Output | Done when |
|---|---|---|---|
| 0 | Project rules + docs skeleton | `AGENTS.md` pointers, `changes/CHANGELOG.md`, `docs/known-gaps.md`, `docs/owner-todo.md`, `docs/features/` | files exist |
| 1 | **Legal foundation** (DPDP first) | site-config, notices JSON, `/legal`, `/legal/[slug]`, `/api/legal`, footer links, "By continuing…" notice, clear-my-data | pages render, API returns versions |
| 2 | Security baseline | headers + CSP in `next.config.ts`, upload allow-list + re-encode, share-link allow-list validation | headers present, tests pass |
| 3 | Design engine catalogues | palettes 20, fonts 8 pairs, layouts 8, borders 18, patterns 14, surfaces 8, photo frames 9, section presets 6, themes 24 | catalogue integrity tests pass |
| 4 | Engine functions | `applyTheme`, `variationsFor`, `resolveCssVars`, `contrastRatio`, `encodeDesign/decodeDesign`, compatibility rules | unit tests pass |
| 5 | Biodata renderer | `BiodataDocument` with all 8 layouts, border SVG, pattern layer, photo frames, sections, ornaments, en/hi labels | every layout × sample renders, no overflow on sample |
| 6 | Stores | draft autosave, undo/redo, versions, photos, quota-error handling | manual check + tests for reducers |
| 7 | Studio UI | header actions, step navigator, steps 1–4 forms, step 5 panels (themes, layouts, borders, backgrounds, patterns, typography, colours, photo frames, ornaments, section styles), step 6 export | full flow works by hand |
| 8 | Preview pane | zoom/fit/full screen/pages/compare, overflow + contrast warnings | works at 320 / 768 / 1440 px |
| 9 | Templates, Inspiration, My Designs, Home | pages | render, actions work |
| 10 | Verify | `pnpm lint`, `tsc --noEmit`, `node --test`, `pnpm build`, browser check | all green, results in change log |
| 11 | Record | change log, feature doc, known gaps, owner TODO | written |

## 3. Threat model (Phase 1)

Assets: the user's personal data and photo (on device), the brand's reputation, the app's integrity.
Actors: the user, someone else using the same device, a malicious share-link author, a malicious file.

| Abuse case | Defence (layer) |
|---|---|
| Share link carrying script / huge payload | Decoder caps length (4 KB), parses JSON, keeps only allow-listed ids and clamps numbers; colours must match `#rrggbb` (prevent) — unit tested |
| Share link leaking personal data | Codec only serialises `BiodataDesign`; test asserts no profile keys (prevent) |
| XSS via biodata text | React escaping only; no `dangerouslySetInnerHTML` anywhere with user data (prevent); CSP (enforce) |
| Malicious / huge image upload | MIME + extension allow-list, 10 MB cap, decoded through `createImageBitmap` and re-encoded to JPEG (prevent) |
| Photo GPS/EXIF leak in exported PDF | Re-encoding drops metadata (prevent) |
| Shared device exposes data | "Clear all my data" in footer + My Designs; Privacy Notice explains storage (recover) |
| Clickjacking | `X-Frame-Options: DENY`, `frame-ancestors 'none'` (prevent) |
| Third-party tracking without consent | No third-party scripts at all; fonts self-hosted (prevent) |

## 4. Verification checklist

- [ ] `pnpm lint` clean · `pnpm exec tsc --noEmit` clean · `node --test tests/` green · `pnpm build` green
- [ ] Studio: fill steps 1–4, change each design dimension, undo/redo, save, compare, share link, print
- [ ] 320 px, 768 px, 1440 px layouts
- [ ] Security headers present on `/`
- [ ] `/legal/privacy`, `/api/legal` render

## 5. Phase 2+ backlog (ordered)

1. Raster art packs (painted florals, Mughal arch, temple) as optimised AVIF/WebP layers
2. PNG/JPG export (needs `html-to-image` or server rendering — owner OK)
3. Layouts L09–L18, themes to 34, custom fields, section reorder (drag)
4. Accounts (phone OTP) + cloud save + full consent ledger + rights requests + grievance inbox
5. Server-side PDF (headless Chromium) with signed, expiring view-only share links
6. Lighthouse CI + RUM, Playwright e2e, gitleaks/Semgrep in CI

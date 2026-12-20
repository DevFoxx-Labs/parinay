# Change log

Newest first. One entry per task; old entries are never rewritten.

## 2026-12-19 — Phase 1: Design Studio + legal foundation

**What:** First build of VivahPatra on the Create Next App skeleton.

- Docs: [PRD](../docs/PRD.md), [implementation plan](../docs/implementation-plan.md), project rules in `AGENTS.md`, feature docs, known gaps, owner TODO.
- **Legal foundation (DPDP first):** versioned Privacy Notice (EN + HI), Terms and Cookie & Storage Policy in `content/legal/*.json`; pages `/legal`, `/legal/{slug}`, `/legal/privacy/hi`; JSON `GET /api/legal`, `GET /api/legal/{slug}`; Grievance Officer card; company details from env with marked placeholders; *Clear all my data*.
- **Design engine** (`lib/design`): 31 themes in 6 collections, 8 layouts, 18 borders, 8 page backgrounds, 14 patterns, 10 font pairs (incl. 4 Devanagari), 22 palettes × 11 colour roles, 9 photo frames, 6 section presets + 6 section options, 5 title ornaments; one-click variations; Hindi font rules; WCAG contrast warnings with fixes; sanitiser + design-only share codec.
- **Studio** (`/studio`): 6 steps as in the reference design, 10 design tabs, live A4 preview (zoom, fit, pages, full screen), overflow detection with *Make it fit*, undo/redo, autosave, save/update versions, compare, share design link, print-to-PDF; phone layout with bottom bar.
- Pages: Home, Templates, Inspiration (9 server-rendered samples), My Designs.
- Security: CSP + security headers, `poweredByHeader: false`, photo allow-list + on-device re-encoding (strips EXIF/GPS), share-link allow-list validation, sanitised localStorage.
- Packages: `@hugeicons/react`, `@hugeicons/core-free-icons` (required by the icon rule).

**Threat model:** see [implementation plan §3](../docs/implementation-plan.md#3-threat-model-phase-1). Abuse cases covered by tests: tampered share link (ids, colours, numbers, size, non-JSON), personal data in share links, pattern colour injection, tampered stored profile.

**Verification:**
- `pnpm lint` — clean
- `pnpm typecheck` — clean
- `pnpm test` — 43/43 pass (caught and fixed 3 palettes whose accent failed 4.5:1)
- `pnpm build` — green; all routes static/SSG
- `curl -I /` — CSP, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, HSTS present
- Browser walkthrough (headless Edge via DevTools protocol, production build): typed details → live preview; theme change keeps details; undo restores previous theme; हिन्दी switches font pair to T06; save version → My Designs; compare dialog; Download PDF renders the A4 pages into the print root and cleans up; share link contains no personal data, a tampered link is rejected, a valid link changes only the design; `/legal/privacy/hi` and `/api/legal` work, unknown slug → 404; *Clear all my data* empties all three storage keys.
- No console errors on any page; no horizontal overflow at 320 px and 1280 px (fixed during the pass: an invalid `<p>`-around-`<dialog>` hydration error on My Designs, header and card widths at 320 px, the Share button showing on phones, and a CSP `upgrade-insecure-requests` that blocked assets over plain-HTTP localhost).
- Not verified: Lighthouse numbers, a real print-to-PDF file, and real phone hardware (gaps G-11 / G-06 / G-02).

**Gaps logged:** G-01 … G-11 in [docs/known-gaps.md](../docs/known-gaps.md).

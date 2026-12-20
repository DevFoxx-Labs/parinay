# Known gaps

🔴 high · 🟠 medium · 🟡 low. Fix a gap when you touch its area; never build on top of a 🔴.

| # | Sev | Area / path | Gap and impact | Fix |
|---|---|---|---|---|
| G-01 | 🟡 | Export (`components/studio/PrintHost.tsx`) | No PNG/JPG export for WhatsApp; users send the PDF. | Add a rasteriser (`html-to-image`, needs owner OK) or server rendering (Phase 3). |
| G-02 | 🟠 | Export | PDF goes through the browser print dialog; users must pick *Save as PDF*, margins *None* and *Background graphics*. Mobile Safari/Chrome print support varies. | Server-side PDF (headless Chromium) in Phase 3; until then Step 6 shows the instructions. |
| G-03 | 🟡 | Art (`components/biodata/motifs.tsx`, `BorderArt.tsx`) | Ornaments are procedural vector art. They recolour and print sharply, but they are simpler than the painted florals and Mughal/temple artwork in the reference image. | Phase 2 art packs: commissioned or AI-generated, curated, as optimised AVIF/WebP layers with licence records. |
| G-04 | 🟠 | DPDP (Phase 3) | No consent ledger, consent screen or rights-request form, because no personal data reaches a server today. **Must ship before any server-side storage, accounts or analytics.** | Implement the full DPDP foundation (`consent_records`, server-validated sign-up consent, "Your consents", grievance inbox) with accounts. |
| G-05 | 🟡 | CSP (`next.config.ts`) | `script-src 'unsafe-inline'` is needed for the framework bootstrap with static prerendering. No third-party origins are allowed, so the exposure is limited. | Move to per-request nonces through `proxy.ts` when pages become dynamic, or hashes. |
| G-06 | 🟠 | Tests | Only unit tests (`node --test`). No browser e2e (flow, print, 320 px), no Lighthouse CI, no gitleaks/Semgrep in CI, no CI at all yet. | Add Playwright + Lighthouse CI + GitHub Actions (lint, typecheck, test, build, audit, gitleaks, Semgrep) — needs owner OK for packages. |
| G-07 | 🟡 | UI | App chrome is light-only (`color-scheme: light`); the biodata is a print surface, so dark mode is not offered. | Optional dark chrome later; the document stays light. |
| G-08 | 🟡 | Content | Layouts L09–L18, custom fields, section reordering, up to 3 photos (PRD C-9..C-11) not built. | Phase 2 backlog. |
| G-09 | 🟡 | Storage (`lib/store/*`) | localStorage is ~5 MB; many versions with large photos can fill it. Errors are shown, and photos are capped to ≤ 900 px JPEG. | Move photos to IndexedDB if users hit the limit. |
| G-10 | 🟠 | Legal (`content/legal/*.json`) | Texts are drafts with placeholders; Hindi only for the Privacy Notice. | Owner supplies entity + Grievance Officer details; lawyer review; Hindi Terms. |
| G-11 | 🟡 | Perf | Lighthouse numbers not yet measured (no browser automation available this session). | Measure home, templates and studio on mobile (median of 5) and record them in the change log. |

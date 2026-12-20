# Privacy & Legal (DPDP foundation)

_Last updated: 2026-12-19 · Change log: [2026-12-19 — Phase 1](../../changes/CHANGELOG.md#2026-12-19--phase-1-design-studio-legal-foundation)_

## What it does and why

Shows the Privacy Notice, Terms of Service and Cookie & Storage Policy from **one versioned source**, on the website and as JSON for a future mobile app. Required by the DPDP Act 2023 / Rules 2025 before any feature that handles personal data.

## Who uses it

Everyone, without signing in (there are no accounts). Linked from the footer on every page, the profile menu, and the "By continuing you agree…" line under *Create your biodata* on the home page.

## Flow

```
content/legal/{privacy,terms,cookies}.json  ──► lib/legal.ts (fills {{placeholders}} from env via lib/site-config.ts)
        │                                              │
        ├──► /legal, /legal/{slug}, /legal/privacy/hi  (static pages)
        └──► GET /api/legal, GET /api/legal/{slug}     (JSON, en + hi)
```

- Company name, address, support email and Grievance Officer details come from server env vars (`.env.example`). Until set, pages show **[TO BE CONFIRMED: …]**.
- Each notice has `version` and `last_updated`; `noticeVersionString()` gives `privacy@…;terms@…;cookies@…` for the future consent ledger.
- Privacy Notice in English and Hindi. The Hindi text says the English version prevails.
- Every page shows a *Draft — awaiting legal review* banner while `draft: true`.

## Consent in Phase 1

No personal data reaches the server and nothing optional is collected, so there is no consent ledger yet. The home page shows "By continuing you agree to the Terms and Privacy Notice". Phase 3 (accounts) must add: unticked sign-up checkbox validated on the server, `consent_records` ledger, "Your consents" screen, and rights-request form (tracked as gap G-04).

## Rights in Phase 1

- Access / correction: inside the studio (all data is visible and editable).
- Erasure: *Clear all my data* (footer, profile menu, My Designs) deletes every storage key with a confirmation dialog.
- Grievance: Grievance Officer card on `/legal`, with 48 h acknowledgement and 30-day resolution.

## How to test by hand

- [ ] `/legal` lists 3 notices with versions and the Grievance Officer card.
- [ ] `/legal/privacy` ↔ `/legal/privacy/hi` language switch works.
- [ ] `curl /api/legal` and `/api/legal/privacy` return JSON with `version`; `/api/legal/nope` → 404.
- [ ] Set `GRIEVANCE_OFFICER_NAME` and rebuild → the placeholder is replaced.

## Key files

`content/legal/*.json`, `lib/legal.ts`, `lib/site-config.ts`, `app/legal/**`, `app/api/legal/**`, `components/site/{NoticeView,SiteFooter,ClearDataButton}.tsx`

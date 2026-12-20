<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## VivahPatra project rules

Product docs: [docs/PRD.md](docs/PRD.md) · [docs/implementation-plan.md](docs/implementation-plan.md) · feature flows in [docs/features/](docs/features/README.md).

Before a task read `changes/CHANGELOG.md` (entries for the area) and `docs/known-gaps.md`. After a task: change-log entry, update the feature doc in `docs/features/`, log new gaps, owner-only steps in `docs/owner-todo.md`.

The owner's global rules apply here in full (DPDP compliance first, security by design, database safety, engineering workflow, feature flow docs, web performance, admin panel design). Project-specific points:

- **DPDP:** Phase 1 is local-only — no personal data leaves the browser. Any feature that sends data to a server, adds a tracker/SDK or a new purpose must first update `content/legal/*.json` (bump `version`), add consent capture + the consent ledger, and update the Cookie & Storage Policy (it lists every storage key).
- **Icons:** Hugeicons free only (`@hugeicons/react` + `@hugeicons/core-free-icons`) via `components/ui/Icon.tsx`. No other icon library, no ad-hoc inline SVG icons. Decorative biodata ornaments in `components/biodata/` are artwork, not icons.
- **Design engine** (`lib/design/`, `lib/biodata/`) is pure TypeScript with `.ts` import extensions so `node --test` runs it. Every new catalogue item must pass `tests/design-engine.test.ts` (palette contrast, theme references).
- **Untrusted input:** share links and anything from localStorage go through `sanitizeDesign` / `sanitizeProfile`. Never `dangerouslySetInnerHTML` with user data.
- **No native `confirm()`/`alert()`** — use `components/ui/Dialog.tsx` and `toast()`.
- **Verify:** `pnpm verify` (lint + typecheck + unit tests + build).

"use client";

import { DEFAULT_DESIGN } from "@/lib/design/compose";
import { sanitizeDesign } from "@/lib/design/sanitize";
import type { BiodataDesign } from "@/lib/design/types";
import { DEFAULT_CROP, EMPTY_PROFILE, sanitizeProfile, type BiodataProfile, type FieldKey, type PhotoCrop } from "@/lib/biodata/schema";
import { createStore, readJson, STORAGE_KEYS, writeJson, type SaveResult } from "./core";

const HISTORY_LIMIT = 40;
const COALESCE_MS = 700;

export interface StudioState {
  hydrated: boolean;
  profile: BiodataProfile;
  design: BiodataDesign;
  past: BiodataDesign[];
  future: BiodataDesign[];
  /** saved version this draft was opened from / last saved as */
  versionId: string | null;
  lastSavedAt: number | null;
  saveError: SaveResult | null;
}

export const studioStore = createStore<StudioState>({
  hydrated: false,
  profile: EMPTY_PROFILE,
  design: DEFAULT_DESIGN,
  past: [],
  future: [],
  versionId: null,
  lastSavedAt: null,
  saveError: null,
});

let lastRecord = { key: "", at: 0 };
let saveTimer: ReturnType<typeof setTimeout> | null = null;

function persistSoon() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(persistNow, 400);
}

export function persistNow() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = null;
  const s = studioStore.get();
  if (!s.hydrated) return;
  const result = writeJson(STORAGE_KEYS.draft, { profile: s.profile, design: s.design, versionId: s.versionId });
  studioStore.set((prev) => ({ ...prev, lastSavedAt: result.ok ? Date.now() : prev.lastSavedAt, saveError: result.ok ? null : result }));
}

export function hydrateStudio() {
  if (studioStore.get().hydrated) return;
  const raw = readJson(STORAGE_KEYS.draft) as { profile?: unknown; design?: unknown; versionId?: unknown } | null;
  studioStore.set((s) => ({
    ...s,
    hydrated: true,
    profile: raw ? sanitizeProfile(raw.profile) : s.profile,
    design: raw?.design ? sanitizeDesign(raw.design) : s.design,
    versionId: typeof raw?.versionId === "string" ? raw.versionId : null,
  }));
}

// ---------------------------------------------------------------- profile
export function setField(key: FieldKey, value: string) {
  studioStore.set((s) => ({ ...s, profile: { ...s.profile, values: { ...s.profile.values, [key]: value } } }));
  persistSoon();
}

export function setPhoto(photoId: string | null) {
  studioStore.set((s) => ({ ...s, profile: { ...s.profile, photoId, photoCrop: DEFAULT_CROP } }));
  persistSoon();
}

export function setPhotoCrop(crop: Partial<PhotoCrop>) {
  studioStore.set((s) => ({ ...s, profile: { ...s.profile, photoCrop: { ...s.profile.photoCrop, ...crop } } }));
  persistSoon();
}

// ---------------------------------------------------------------- design (with undo/redo)
/**
 * Update the design. Rapid changes with the same `coalesceKey` (slider drags, colour picking)
 * collapse into one undo step.
 */
export function updateDesign(updater: (d: BiodataDesign) => BiodataDesign, coalesceKey?: string) {
  const now = Date.now();
  const coalesce = !!coalesceKey && lastRecord.key === coalesceKey && now - lastRecord.at < COALESCE_MS;
  lastRecord = { key: coalesceKey ?? "", at: now };
  studioStore.set((s) => {
    const next = updater(s.design);
    if (next === s.design) return s;
    return {
      ...s,
      design: next,
      past: coalesce ? s.past : [...s.past, s.design].slice(-HISTORY_LIMIT),
      future: [],
    };
  });
  persistSoon();
}

export function undo() {
  studioStore.set((s) => {
    if (!s.past.length) return s;
    const prev = s.past[s.past.length - 1];
    return { ...s, design: prev, past: s.past.slice(0, -1), future: [s.design, ...s.future] };
  });
  lastRecord = { key: "", at: 0 };
  persistSoon();
}

export function redo() {
  studioStore.set((s) => {
    if (!s.future.length) return s;
    const [next, ...rest] = s.future;
    return { ...s, design: next, past: [...s.past, s.design], future: rest };
  });
  lastRecord = { key: "", at: 0 };
  persistSoon();
}

// ---------------------------------------------------------------- whole-draft operations
export function loadIntoStudio(profile: BiodataProfile, design: BiodataDesign, versionId: string | null) {
  studioStore.set((s) => ({ ...s, hydrated: true, profile, design, versionId, past: [...s.past, s.design].slice(-HISTORY_LIMIT), future: [] }));
  persistNow();
}

/** Apply a shared/inspiration design without touching the user's details. */
export function applyDesignOnly(design: BiodataDesign) {
  updateDesign(() => design);
}

export function setVersionId(versionId: string | null) {
  studioStore.set((s) => ({ ...s, versionId }));
  persistSoon();
}

export function resetStudio() {
  studioStore.set((s) => ({ ...s, profile: EMPTY_PROFILE, design: DEFAULT_DESIGN, past: [], future: [], versionId: null, lastSavedAt: null, saveError: null }));
}

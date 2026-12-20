"use client";

import { sanitizeDesign } from "@/lib/design/sanitize";
import type { BiodataDesign } from "@/lib/design/types";
import { sanitizeProfile, type BiodataProfile } from "@/lib/biodata/schema";
import { createStore, newId, readJson, STORAGE_KEYS, writeJson, type SaveResult } from "./core";
import { collectPhotos, hydratePhotos, photoStore } from "./photos";
import { hydrateStudio, resetStudio, studioStore } from "./studio";

export interface SavedVersion {
  id: string;
  name: string;
  favourite: boolean;
  createdAt: number;
  updatedAt: number;
  profile: BiodataProfile;
  design: BiodataDesign;
}

export const MAX_VERSIONS = 30;

export const designsStore = createStore<{ hydrated: boolean; list: SavedVersion[] }>({ hydrated: false, list: [] });

function sanitizeVersion(v: unknown): SavedVersion | null {
  if (typeof v !== "object" || v === null) return null;
  const x = v as Record<string, unknown>;
  if (typeof x.id !== "string" || !/^[a-z0-9-]{1,64}$/.test(x.id)) return null;
  return {
    id: x.id,
    name: typeof x.name === "string" && x.name.trim() ? x.name.slice(0, 60) : "Untitled design",
    favourite: x.favourite === true,
    createdAt: typeof x.createdAt === "number" ? x.createdAt : Date.now(),
    updatedAt: typeof x.updatedAt === "number" ? x.updatedAt : Date.now(),
    profile: sanitizeProfile(x.profile),
    design: sanitizeDesign(x.design),
  };
}

export function hydrateDesigns() {
  if (designsStore.get().hydrated) return;
  const raw = readJson(STORAGE_KEYS.designs);
  const list = Array.isArray(raw) ? raw.map(sanitizeVersion).filter((v): v is SavedVersion => v !== null) : [];
  designsStore.set({ hydrated: true, list });
}

/** Hydrate every on-device store once (client only). */
export function hydrateAll() {
  hydratePhotos();
  hydrateStudio();
  hydrateDesigns();
}

function commit(list: SavedVersion[]): SaveResult {
  const result = writeJson(STORAGE_KEYS.designs, list);
  if (result.ok) designsStore.set((s) => ({ ...s, list }));
  return result;
}

export function saveVersion(name: string, profile: BiodataProfile, design: BiodataDesign, existingId: string | null): { id: string } | { error: SaveResult } {
  const list = designsStore.get().list;
  const now = Date.now();
  const existing = existingId ? list.find((v) => v.id === existingId) : undefined;
  if (!existing && list.length >= MAX_VERSIONS) return { error: { ok: false, reason: "quota" } };
  const version: SavedVersion = existing
    ? { ...existing, name: name || existing.name, profile, design, updatedAt: now }
    : { id: newId(), name: name || "Untitled design", favourite: false, createdAt: now, updatedAt: now, profile, design };
  const next = existing ? list.map((v) => (v.id === existing.id ? version : v)) : [version, ...list];
  const result = commit(next);
  return result.ok ? { id: version.id } : { error: result };
}

export function renameVersion(id: string, name: string) {
  return commit(designsStore.get().list.map((v) => (v.id === id ? { ...v, name: name.slice(0, 60) || v.name, updatedAt: Date.now() } : v)));
}

export function toggleFavourite(id: string) {
  return commit(designsStore.get().list.map((v) => (v.id === id ? { ...v, favourite: !v.favourite } : v)));
}

export function duplicateVersion(id: string) {
  const list = designsStore.get().list;
  const src = list.find((v) => v.id === id);
  if (!src || list.length >= MAX_VERSIONS) return { ok: false, reason: "quota" } as SaveResult;
  const now = Date.now();
  return commit([{ ...src, id: newId(), name: `${src.name} (copy)`, favourite: false, createdAt: now, updatedAt: now }, ...list]);
}

export function deleteVersion(id: string) {
  const result = commit(designsStore.get().list.filter((v) => v.id !== id));
  gcPhotos();
  return result;
}

export function gcPhotos() {
  const inUse = new Set<string>();
  const draftPhoto = studioStore.get().profile.photoId;
  if (draftPhoto) inUse.add(draftPhoto);
  for (const v of designsStore.get().list) if (v.profile.photoId) inUse.add(v.profile.photoId);
  return collectPhotos(inUse);
}

/** "Clear all my data from this device" — drafts, versions and photos. */
export function clearAllLocalData() {
  for (const key of Object.values(STORAGE_KEYS)) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* storage unavailable: nothing to clear */
    }
  }
  photoStore.set({});
  designsStore.set({ hydrated: true, list: [] });
  resetStudio();
  studioStore.set((s) => ({ ...s, hydrated: true }));
}

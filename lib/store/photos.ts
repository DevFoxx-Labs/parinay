"use client";

import { createStore, newId, readJson, STORAGE_KEYS, writeJson, type SaveResult } from "./core";

export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const MAX_EDGE = 900;

type PhotoMap = Record<string, string>;

export const photoStore = createStore<PhotoMap>({});

const DATA_URL = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;

export function hydratePhotos() {
  const raw = readJson(STORAGE_KEYS.photos);
  const clean: PhotoMap = {};
  if (raw && typeof raw === "object") {
    for (const [id, url] of Object.entries(raw as Record<string, unknown>)) {
      if (/^[a-z0-9-]{1,64}$/.test(id) && typeof url === "string" && DATA_URL.test(url)) clean[id] = url;
    }
  }
  photoStore.set(clean);
}

export type PhotoError = "type" | "size" | "decode" | "quota";

/**
 * Validate, then decode and re-encode the photo on the device.
 * Re-encoding through a canvas drops EXIF metadata (including GPS location).
 */
export async function addPhoto(file: File): Promise<{ id: string } | { error: PhotoError }> {
  if (!(PHOTO_TYPES as readonly string[]).includes(file.type)) return { error: "type" };
  if (file.size > MAX_PHOTO_BYTES) return { error: "size" };

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return { error: "decode" };
  }
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { error: "decode" };
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const dataUrl = canvas.toDataURL("image/jpeg", 0.86);

  const id = newId();
  const next = { ...photoStore.get(), [id]: dataUrl };
  const result = writeJson(STORAGE_KEYS.photos, next);
  if (!result.ok) return { error: "quota" };
  photoStore.set(next);
  return { id };
}

/** Remove photos no longer referenced by the draft or any saved version. */
export function collectPhotos(inUse: Set<string>): SaveResult {
  const current = photoStore.get();
  const next: PhotoMap = {};
  for (const [id, url] of Object.entries(current)) if (inUse.has(id)) next[id] = url;
  if (Object.keys(next).length === Object.keys(current).length) return { ok: true };
  photoStore.set(next);
  return writeJson(STORAGE_KEYS.photos, next);
}

export const PHOTO_ERROR_TEXT: Record<PhotoError, string> = {
  type: "Please choose a JPG, PNG or WebP photo.",
  size: "That photo is larger than 10 MB. Please choose a smaller one.",
  decode: "We couldn't read that photo. Please try another one.",
  quota: "Your browser storage is full. Delete an old saved version in My Designs and try again.",
};

"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store/core";
import { designsStore, hydrateAll } from "@/lib/store/designs";
import { photoStore } from "@/lib/store/photos";
import { studioStore } from "@/lib/store/studio";

export function useHydrated() {
  useEffect(() => {
    hydrateAll();
  }, []);
  return useStore(studioStore, (s) => s.hydrated);
}

export const useStudio = () => useStore(studioStore, (s) => s);
export const useDesign = () => useStore(studioStore, (s) => s.design);
export const useProfile = () => useStore(studioStore, (s) => s.profile);
export const useVersions = () => useStore(designsStore, (s) => s.list);
export const useVersionsHydrated = () => useStore(designsStore, (s) => s.hydrated);

export function usePhotoSrc(photoId: string | null) {
  return useStore(photoStore, (m) => (photoId ? (m[photoId] ?? null) : null));
}

/** True while the user has not typed anything — the preview shows faded sample text. */
export function isProfileEmpty(values: Record<string, string | undefined>) {
  return !Object.values(values).some((v) => v && v.trim());
}

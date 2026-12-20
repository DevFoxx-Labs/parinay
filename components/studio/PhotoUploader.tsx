"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Slider } from "@/components/ui/Controls";
import { Icon } from "@/components/ui/Icon";
import { toast } from "@/components/ui/Toast";
import { gcPhotos } from "@/lib/store/designs";
import { addPhoto, PHOTO_ERROR_TEXT, PHOTO_TYPES } from "@/lib/store/photos";
import { setPhoto, setPhotoCrop } from "@/lib/store/studio";
import { usePhotoSrc, useProfile } from "./hooks";

export function PhotoUploader() {
  const profile = useProfile();
  const src = usePhotoSrc(profile.photoId);
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  async function handle(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    const result = await addPhoto(file);
    setBusy(false);
    if ("error" in result) {
      toast(PHOTO_ERROR_TEXT[result.error], "error");
      return;
    }
    setPhoto(result.id);
    gcPhotos();
    toast("Photo added. It stays on this device.");
  }

  return (
    <div className="rounded-2xl border border-ui-border bg-ui-surface p-4">
      <div className="flex flex-wrap items-center gap-4">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            void handle(e.dataTransfer.files[0]);
          }}
          className={`flex h-28 w-24 shrink-0 items-center justify-center overflow-hidden rounded-[48px_48px_10px_10px] bg-ui-surface-2 ring-2 ${dragOver ? "ring-ui-primary" : "ring-ui-gold/60"}`}
        >
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element -- on-device data URL
            <img
              src={src}
              alt="Your photo"
              className="h-full w-full object-cover"
              style={{ objectPosition: `50% ${profile.photoCrop.y}%`, transform: `scale(${profile.photoCrop.zoom})`, transformOrigin: `50% ${profile.photoCrop.y}%` }}
            />
          ) : (
            <Icon name="upload" size={28} className="text-ui-gold-dark" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-ui-text">Your photo</p>
          <p className="mt-0.5 text-sm text-ui-muted">JPG, PNG or WebP up to 10 MB. Location data inside the photo is removed and the photo never leaves this device.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" variant="primary" icon="upload" disabled={busy} onClick={() => input.current?.click()}>
              {busy ? "Processing…" : src ? "Change photo" : "Add photo"}
            </Button>
            {src && (
              <Button
                size="sm"
                variant="outline"
                icon="delete"
                onClick={() => {
                  setPhoto(null);
                  gcPhotos();
                }}
              >
                Remove
              </Button>
            )}
          </div>
          <input
            ref={input}
            type="file"
            accept={PHOTO_TYPES.join(",")}
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => {
              void handle(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>
      {src && (
        <div className="mt-4 grid gap-4 border-t border-ui-border pt-4 sm:grid-cols-2">
          <Slider label="Position" value={profile.photoCrop.y} min={0} max={100} step={1} format={(v) => `${v}%`} onChange={(y) => setPhotoCrop({ y })} />
          <Slider label="Zoom" value={profile.photoCrop.zoom} min={1} max={2.5} step={0.05} format={(v) => `${Math.round(v * 100)}%`} onChange={(zoom) => setPhotoCrop({ zoom })} />
        </div>
      )}
    </div>
  );
}

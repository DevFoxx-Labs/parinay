"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BiodataDocument } from "@/components/biodata/BiodataDocument";
import { Scaled } from "@/components/biodata/Scaled";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { toast } from "@/components/ui/Toast";
import type { BiodataProfile } from "@/lib/biodata/schema";
import { encodeDesign } from "@/lib/design/sanitize";
import { getTheme } from "@/lib/design/themes";
import type { BiodataDesign } from "@/lib/design/types";
import { useStore } from "@/lib/store/core";
import { MAX_VERSIONS, saveVersion } from "@/lib/store/designs";
import { photoStore } from "@/lib/store/photos";
import { loadIntoStudio, setVersionId, studioStore } from "@/lib/store/studio";
import { useVersions } from "./hooks";

// ---------------------------------------------------------------- Save
export function SaveDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const versions = useVersions();
  const s = useStore(studioStore, (x) => x);
  const existing = s.versionId ? versions.find((v) => v.id === s.versionId) : undefined;
  const suggested = `${s.profile.values.fullName?.trim() || "My biodata"} — ${getTheme(s.design.themeId).name}`;
  const [name, setName] = useState("");

  const doSave = (asNew: boolean) => {
    const result = saveVersion((name || (asNew ? suggested : existing?.name) || suggested).trim(), s.profile, s.design, asNew ? null : (existing?.id ?? null));
    if ("error" in result) {
      toast(versions.length >= MAX_VERSIONS ? `You can keep up to ${MAX_VERSIONS} versions. Delete one in My Designs first.` : "Couldn't save — your browser storage is full.", "error");
      return;
    }
    setVersionId(result.id);
    toast(asNew || !existing ? "Saved to My Designs." : "Version updated.");
    setName("");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="sm"
      title="Save this design"
      description="Saved versions stay on this device. Save a few looks and compare them before you download."
      footer={
        <>
          {existing && (
            <Button variant="outline" icon="copy" onClick={() => doSave(true)}>
              Save as new
            </Button>
          )}
          <Button icon="save" onClick={() => doSave(!existing)}>
            {existing ? "Update version" : "Save"}
          </Button>
        </>
      }
    >
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Name
        <input
          autoFocus
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") doSave(!existing);
          }}
          placeholder={existing?.name ?? suggested}
          className="h-11 rounded-xl border border-ui-border-strong/70 bg-white px-3 font-normal focus:border-ui-primary focus:outline-none"
        />
      </label>
      {existing && <p className="mt-3 text-sm text-ui-muted">You opened “{existing.name}”. Update it, or keep it and save this as a new version.</p>}
    </Dialog>
  );
}

// ---------------------------------------------------------------- Share (design only)
export function ShareDialog({ open, onClose, design }: { open: boolean; onClose: () => void; design: BiodataDesign }) {
  const url = useMemo(() => (open && typeof window !== "undefined" ? `${window.location.origin}/studio?d=${encodeDesign(design)}` : ""), [open, design]);
  const canShare = typeof navigator !== "undefined" && "share" in navigator;
  return (
    <Dialog open={open} onClose={onClose} size="sm" title="Share this design" description="Send the look — not your details.">
      <div className="flex flex-col gap-4">
        <p className="flex gap-2 rounded-xl bg-ui-gold-soft px-3 py-2.5 text-sm text-ui-gold-dark">
          <Icon name="shield" size={18} className="mt-0.5 shrink-0" />
          This link carries only the theme, layout, colours, fonts and other design settings. Your name, photo and details are never included.
        </p>
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Design link
          <input readOnly value={url} onFocus={(e) => e.target.select()} className="h-11 rounded-xl border border-ui-border-strong/70 bg-ui-surface-2 px-3 font-mono text-xs" />
        </label>
        <div className="flex flex-wrap gap-2">
          <Button
            icon="copy"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(url);
                toast("Link copied.");
              } catch {
                toast("Couldn't copy automatically — select the link and copy it.", "error");
              }
            }}
          >
            Copy link
          </Button>
          {canShare && (
            <Button
              variant="outline"
              icon="share"
              onClick={() => navigator.share({ title: "A VivahPatra biodata design", text: "Try this biodata design on VivahPatra", url }).catch(() => undefined)}
            >
              Share…
            </Button>
          )}
        </div>
        <p className="text-sm text-ui-muted">To send your finished biodata, use Download PDF and share the file.</p>
      </div>
    </Dialog>
  );
}

// ---------------------------------------------------------------- Compare
type Candidate = { id: string; name: string; design: BiodataDesign; profile: BiodataProfile; versionId: string | null };

export function CompareDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const versions = useVersions();
  const s = useStore(studioStore, (x) => x);
  const photos = useStore(photoStore, (m) => m);
  const candidates: Candidate[] = useMemo(
    () => [
      { id: "draft", name: "Current draft", design: s.design, profile: s.profile, versionId: s.versionId },
      ...versions.map((v) => ({ id: v.id, name: v.name, design: v.design, profile: v.profile, versionId: v.id })),
    ],
    [s.design, s.profile, s.versionId, versions],
  );
  const [left, setLeft] = useState("draft");
  const [right, setRight] = useState<string | null>(null);
  const rightId = right ?? candidates[1]?.id ?? "draft";

  const pick = (id: string) => candidates.find((c) => c.id === id) ?? candidates[0];
  const sides = [pick(left), pick(rightId)];

  return (
    <Dialog open={open} onClose={onClose} size="xl" title="Compare designs" description="Put two versions side by side, then open the one you like best.">
      {candidates.length < 2 ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <Icon name="compare" size={32} className="text-ui-gold-dark" />
          <p className="max-w-sm text-ui-muted">Save at least one version first. Then change the design and compare it with your saved look.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {sides.map((c, k) => (
            <div key={k} className="flex flex-col items-center gap-3">
              <label className="w-full text-sm font-medium">
                <span className="sr-only">{k === 0 ? "Left design" : "Right design"}</span>
                <select
                  value={k === 0 ? left : rightId}
                  onChange={(e) => (k === 0 ? setLeft(e.target.value) : setRight(e.target.value))}
                  className="h-11 w-full rounded-xl border border-ui-border-strong/70 bg-white px-3"
                >
                  {candidates.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="rounded-sm shadow-lg">
                <Scaled scale={0.48}>
                  <BiodataDocument design={c.design} profile={c.profile} photoSrc={c.profile.photoId ? (photos[c.profile.photoId] ?? null) : null} page={0} />
                </Scaled>
              </div>
              {c.id !== "draft" && (
                <Button
                  variant="outline"
                  icon="edit"
                  onClick={() => {
                    loadIntoStudio(c.profile, c.design, c.versionId);
                    toast(`Opened “${c.name}”.`);
                    onClose();
                  }}
                >
                  Open this one
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
      {candidates.length >= 2 && (
        <p className="mt-4 text-center text-sm text-ui-muted">
          Manage versions in{" "}
          <Link href="/my-designs" className="text-ui-primary underline underline-offset-2">
            My Designs
          </Link>
          .
        </p>
      )}
    </Dialog>
  );
}


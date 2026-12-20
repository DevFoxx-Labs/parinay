"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BiodataDocument } from "@/components/biodata/BiodataDocument";
import { Scaled } from "@/components/biodata/Scaled";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { toast } from "@/components/ui/Toast";
import { getTheme } from "@/lib/design/themes";
import { useStore } from "@/lib/store/core";
import { deleteVersion, duplicateVersion, MAX_VERSIONS, renameVersion, toggleFavourite, type SavedVersion } from "@/lib/store/designs";
import { photoStore } from "@/lib/store/photos";
import { loadIntoStudio } from "@/lib/store/studio";
import { CompareDialog } from "./Dialogs";
import { useHydrated, useVersions } from "./hooks";
import { PrintHost, requestPrint } from "./PrintHost";

const fmt = (ms: number) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(ms);

export function MyDesigns() {
  const hydrated = useHydrated();
  const versions = useVersions();
  const photos = useStore(photoStore, (m) => m);
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "fav">("all");
  const [renaming, setRenaming] = useState<SavedVersion | null>(null);
  const [newName, setNewName] = useState("");
  const [deleting, setDeleting] = useState<SavedVersion | null>(null);
  const [comparing, setComparing] = useState(false);

  const list = [...versions].filter((v) => filter === "all" || v.favourite).sort((a, b) => Number(b.favourite) - Number(a.favourite) || b.updatedAt - a.updatedAt);

  if (!hydrated) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
        {[0, 1, 2].map((k) => (
          <div key={k} className="h-[420px] animate-pulse rounded-2xl bg-ui-surface ring-1 ring-ui-border" />
        ))}
      </div>
    );
  }

  if (!versions.length) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-ui-border-strong bg-ui-surface px-6 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ui-primary-soft text-ui-primary">
          <Icon name="heart" size={28} />
        </span>
        <h2 className="font-display text-2xl font-semibold text-ui-text">No saved designs yet</h2>
        <p className="max-w-md text-ui-muted">In the studio, press Save to keep a version here. Save a few looks and compare them side by side before you download.</p>
        <ButtonLink href="/studio" icon="edit">
          Open the studio
        </ButtonLink>
      </div>
    );
  }

  const open = (v: SavedVersion) => {
    loadIntoStudio(v.profile, v.design, v.id);
    router.push("/studio");
  };

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <div role="radiogroup" aria-label="Filter" className="flex gap-1.5">
          {(
            [
              ["all", `All (${versions.length})`],
              ["fav", `Favourites (${versions.filter((v) => v.favourite).length})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={filter === id}
              onClick={() => setFilter(id)}
              className={`h-9 rounded-full px-4 text-sm ${filter === id ? "bg-ui-primary text-white" : "bg-ui-surface ring-1 ring-ui-border-strong/70"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-sm text-ui-muted">
          {versions.length}/{MAX_VERSIONS} versions on this device
        </span>
        <Button variant="outline" size="sm" icon="compare" className="ml-auto" onClick={() => setComparing(true)}>
          Compare
        </Button>
      </div>

      {list.length === 0 ? (
        <p className="rounded-2xl bg-ui-surface p-10 text-center text-ui-muted ring-1 ring-ui-border">No favourites yet — tap the heart on a design to keep it at the top.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((v) => {
            const src = v.profile.photoId ? (photos[v.profile.photoId] ?? null) : null;
            return (
              <li key={v.id} className="flex min-w-0 flex-col rounded-2xl border border-ui-border bg-ui-surface p-4">
                <button type="button" onClick={() => open(v)} className="mx-auto block rounded-sm shadow-md transition hover:shadow-lg" aria-label={`Open ${v.name} in the studio`}>
                  <Scaled scale={0.3}>
                    <BiodataDocument design={v.design} profile={v.profile} photoSrc={src} page={0} />
                  </Scaled>
                </button>
                <div className="mt-4 flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-display text-lg font-semibold text-ui-primary">{v.name}</h2>
                    <p className="text-xs text-ui-muted">
                      {getTheme(v.design.themeId).name} · updated {fmt(v.updatedAt)}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={v.favourite ? "Remove from favourites" : "Add to favourites"}
                    aria-pressed={v.favourite}
                    onClick={() => toggleFavourite(v.id)}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg hover:bg-ui-surface-2 ${v.favourite ? "text-ui-primary" : "text-ui-muted"}`}
                  >
                    <Icon name="heart" size={20} strokeWidth={v.favourite ? 2.4 : 1.6} />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Button size="sm" icon="edit" onClick={() => open(v)}>
                    Open
                  </Button>
                  <Button size="sm" variant="outline" icon="download" onClick={() => requestPrint({ design: v.design, profile: v.profile, src, title: `${v.profile.values.fullName || v.name} - Marriage Biodata` })}>
                    PDF
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    icon="rename"
                    aria-label={`Rename ${v.name}`}
                    onClick={() => {
                      setNewName(v.name);
                      setRenaming(v);
                    }}
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    icon="copy"
                    aria-label={`Duplicate ${v.name}`}
                    onClick={() => {
                      const r = duplicateVersion(v.id);
                      toast(r.ok ? "Duplicated." : `You can keep up to ${MAX_VERSIONS} versions.`, r.ok ? "success" : "error");
                    }}
                  />
                  <Button size="sm" variant="ghost" icon="delete" aria-label={`Delete ${v.name}`} onClick={() => setDeleting(v)} />
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog
        open={!!renaming}
        onClose={() => setRenaming(null)}
        size="sm"
        title="Rename design"
        footer={
          <>
            <Button variant="outline" onClick={() => setRenaming(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (renaming) renameVersion(renaming.id, newName.trim());
                setRenaming(null);
                toast("Renamed.");
              }}
            >
              Save name
            </Button>
          </>
        }
      >
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Name
          <input autoFocus value={newName} maxLength={60} onChange={(e) => setNewName(e.target.value)} className="h-11 rounded-xl border border-ui-border-strong/70 bg-white px-3 font-normal" />
        </label>
      </Dialog>

      <Dialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        size="sm"
        title="Delete this design?"
        description={deleting ? `“${deleting.name}” will be removed from this device. This cannot be undone.` : undefined}
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              icon="delete"
              onClick={() => {
                if (deleting) deleteVersion(deleting.id);
                setDeleting(null);
                toast("Design deleted.");
              }}
            >
              Delete
            </Button>
          </>
        }
      />

      <CompareDialog open={comparing} onClose={() => setComparing(false)} />
      <PrintHost />
    </>
  );
}

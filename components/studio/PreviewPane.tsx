"use client";

import { useDeferredValue, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BiodataDocument, PAGE_H, PAGE_W } from "@/components/biodata/BiodataDocument";
import { Icon } from "@/components/ui/Icon";
import type { BiodataProfile } from "@/lib/biodata/schema";
import { pageCount } from "@/lib/design/compose";
import type { BiodataDesign } from "@/lib/design/types";

const ZOOMS = [0.5, 0.65, 0.75, 0.9, 1, 1.25, 1.5];

interface PreviewPaneProps {
  design: BiodataDesign;
  profile: BiodataProfile;
  photoSrc: string | null;
  ghost: boolean;
  onOverflow?: (pages: number[]) => void;
  onCompare?: () => void;
  toolbarExtra?: React.ReactNode;
}

function ToolButton({ label, icon, onClick, disabled }: { label: string; icon: Parameters<typeof Icon>[0]["name"]; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} disabled={disabled} className="flex h-10 w-10 items-center justify-center rounded-lg text-ui-text hover:bg-ui-surface-2 disabled:opacity-35">
      <Icon name={icon} size={18} />
    </button>
  );
}

export function PreviewPane({ design, profile, photoSrc, ghost, onOverflow, onCompare, toolbarExtra }: PreviewPaneProps) {
  // keep typing responsive: the preview renders with a deferred copy (INP)
  const d = useDeferredValue(design);
  const p = useDeferredValue(profile);
  const pages = pageCount(d);
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState<number | "fit">("fit");
  const [fit, setFit] = useState(0.5);
  const stage = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const docRef = useRef<HTMLDivElement>(null);
  const current = Math.min(page, pages - 1);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setFit(Math.max(0.2, Math.min((width - 32) / PAGE_W, (height - 32) / PAGE_H)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // overflow detection after every render of the document (and when fonts finish loading)
  useLayoutEffect(() => {
    if (!onOverflow) return;
    const check = () => {
      const contents = docRef.current?.querySelectorAll<HTMLElement>("[data-bd-content]") ?? [];
      const over: number[] = [];
      contents.forEach((el) => {
        const pageIndex = Number(el.parentElement?.dataset.page ?? 0);
        if (el.scrollHeight > el.clientHeight + 2) over.push(pageIndex);
      });
      onOverflow(over);
    };
    check();
    document.fonts?.ready.then(check).catch(() => undefined);
  }, [d, p, photoSrc, onOverflow, current]);

  const scale = zoom === "fit" ? fit : zoom;
  const zoomIndex = ZOOMS.findIndex((z) => z >= scale - 0.001);
  const stepZoom = (dir: 1 | -1) => {
    const i = zoomIndex === -1 ? ZOOMS.length - 1 : zoomIndex;
    const next = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, i + dir))];
    setZoom(next);
  };

  return (
    <div ref={root} className="flex h-full min-h-0 flex-col bg-[#efe6d8]">
      <div ref={stage} className="ui-scroll relative min-h-0 flex-1 overflow-auto">
        <div className="flex min-h-full min-w-full items-start justify-center p-4" style={{ width: zoom === "fit" ? undefined : PAGE_W * scale + 32 }}>
          <div
            ref={docRef}
            className="shrink-0 shadow-[0_18px_40px_-18px_rgb(60_30_10/0.45)]"
            style={{ width: PAGE_W * scale, height: PAGE_H * scale }}
            aria-label={`Biodata preview, page ${current + 1} of ${pages}`}
            role="img"
          >
            <div style={{ width: PAGE_W, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
              <BiodataDocument design={d} profile={p} photoSrc={photoSrc} ghost={ghost} page={current} />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-ui-border bg-ui-surface px-3 py-2">
        {pages > 1 && (
          <div className="flex items-center rounded-xl ring-1 ring-ui-border">
            <ToolButton label="Previous page" icon="arrowLeft" onClick={() => setPage(Math.max(0, current - 1))} disabled={current === 0} />
            <span className="min-w-12 text-center text-sm tabular-nums">
              {current + 1} / {pages}
            </span>
            <ToolButton label="Next page" icon="arrowRight" onClick={() => setPage(Math.min(pages - 1, current + 1))} disabled={current >= pages - 1} />
          </div>
        )}
        <div className="flex items-center rounded-xl ring-1 ring-ui-border">
          <ToolButton label="Zoom out" icon="minus" onClick={() => stepZoom(-1)} />
          <span className="min-w-14 text-center text-sm tabular-nums" aria-live="polite">
            {Math.round(scale * 100)}%
          </span>
          <ToolButton label="Zoom in" icon="plus" onClick={() => stepZoom(1)} />
        </div>
        <div className="rounded-xl ring-1 ring-ui-border">
          <ToolButton label="Fit to screen" icon="fit" onClick={() => setZoom("fit")} />
        </div>
        {onCompare && (
          <button type="button" onClick={onCompare} className="flex h-10 items-center gap-2 rounded-xl px-3 text-sm ring-1 ring-ui-border hover:bg-ui-surface-2">
            <Icon name="compare" size={18} />
            Compare
          </button>
        )}
        <div className="rounded-xl ring-1 ring-ui-border">
          <ToolButton
            label="Full screen"
            icon="fullscreen"
            onClick={() => {
              if (document.fullscreenElement) void document.exitFullscreen();
              else void root.current?.requestFullscreen?.();
            }}
          />
        </div>
        {toolbarExtra}
      </div>
    </div>
  );
}

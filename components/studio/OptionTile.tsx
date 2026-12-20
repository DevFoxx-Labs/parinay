"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

/** A selectable visual option (radio semantics). Use inside a role="radiogroup". */
export function OptionTile({
  selected,
  onSelect,
  label,
  sublabel,
  children,
  className = "",
}: {
  selected: boolean;
  onSelect: () => void;
  label: string;
  sublabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`group flex min-w-0 flex-col items-center gap-1.5 rounded-xl p-1.5 text-center transition ${selected ? "bg-ui-primary-soft/60" : "hover:bg-ui-surface-2"} ${className}`}
    >
      <span
        className={`relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-ui-surface-2 ring-1 transition ${
          selected ? "ring-2 ring-ui-primary shadow-md" : "ring-ui-border group-hover:ring-ui-border-strong"
        }`}
      >
        {children}
        {selected && (
          <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-ui-primary text-white shadow">
            <Icon name="check" size={14} strokeWidth={2.2} />
          </span>
        )}
      </span>
      <span className={`w-full truncate text-[13px] ${selected ? "font-semibold text-ui-primary" : "text-ui-text"}`}>{label}</span>
      {sublabel && <span className="-mt-1 w-full truncate text-[11px] text-ui-muted">{sublabel}</span>}
    </button>
  );
}

export function TileGrid({ label, children, min = 116 }: { label: string; children: ReactNode; min?: number }) {
  return (
    <div role="radiogroup" aria-label={label} className="grid gap-2" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))` }}>
      {children}
    </div>
  );
}

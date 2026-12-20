"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ClearDataButton } from "./ClearDataButton";

/** No accounts in Phase 1 — this menu is "your data on this device". */
export function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      // clicks inside a modal opened from this menu (e.g. Clear data) must not close the menu under it
      if ((e.target as Element | null)?.closest?.("dialog")) return;
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item = "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-ui-text hover:bg-ui-surface-2";
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Your data menu"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
        className="flex h-11 w-11 items-center justify-center rounded-full ring-2 ring-[#e3bf6a]/80 hover:bg-white/10"
      >
        <Icon name="userCircle" size={26} strokeWidth={1.4} />
      </button>
      {open && (
        <div id={menuId} className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-ui-border bg-ui-surface p-2 text-ui-text shadow-xl">
          <p className="px-3 pb-2 pt-1 text-xs text-ui-muted">No account needed. Your work is saved on this device.</p>
          <Link href="/my-designs" className={item} onClick={() => setOpen(false)}>
            <Icon name="heart" size={18} /> My Designs
          </Link>
          <Link href="/legal" className={item} onClick={() => setOpen(false)}>
            <Icon name="shield" size={18} /> Privacy &amp; Legal
          </Link>
          <div className="my-1 border-t border-ui-border" />
          <ClearDataButton className={`${item} text-ui-primary`} />
        </div>
      )}
    </div>
  );
}

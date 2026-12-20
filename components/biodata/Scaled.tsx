import type { ReactNode } from "react";
import { PAGE_H, PAGE_W } from "./BorderArt";

/** Shows a 794×1123 page at `scale`, reserving exactly the scaled box (no layout shift). */
export function Scaled({ scale, children, className = "", pages = 1, gap = 0 }: { scale: number; children: ReactNode; className?: string; pages?: number; gap?: number }) {
  const h = PAGE_H * pages + gap * (pages - 1);
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ width: PAGE_W * scale, height: h * scale }}>
      <div style={{ width: PAGE_W, transform: `scale(${scale})`, transformOrigin: "0 0", display: "flex", flexDirection: "column", gap }}>{children}</div>
    </div>
  );
}

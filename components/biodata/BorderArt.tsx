import type { ReactNode } from "react";
import { Bell, Curl, Diamond, Feather, FloralCorner, Flower, Leaf, Lotus, Mandala, Paisley } from "./motifs";

export const PAGE_W = 794;
export const PAGE_H = 1123;

interface BorderProps {
  styleId: string;
  width: number;
  opacity: number;
  inset: number;
}

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

const ORNAMENTAL = new Set(["floral-corners", "lotus-corners", "peacock", "mandala", "filigree", "paisley", "botanical-vine"]);

/** Where content may start so it never collides with the border art. */
export function contentInsets(styleId: string, inset: number): Insets {
  const base = inset + 30;
  if (styleId === "none") return { top: 40, right: 40, bottom: 40, left: 40 };
  if (styleId === "mughal-arch") return { top: inset + 34, right: inset + 44, bottom: inset + 40, left: inset + 44 };
  if (styleId === "temple") return { top: inset + 62, right: inset + 60, bottom: inset + 40, left: inset + 60 };
  if (ORNAMENTAL.has(styleId)) return { top: base + 6, right: base + 6, bottom: base + 6, left: base + 6 };
  if (styleId === "geometric" || styleId === "scalloped" || styleId === "beaded") return { top: base + 6, right: base + 6, bottom: base + 6, left: base + 6 };
  return { top: base, right: base, bottom: base, left: base };
}

function Rect({ i, w, rx = 0, dash, cap }: { i: number; w: number; rx?: number; dash?: string; cap?: "round" }) {
  return (
    <rect x={i} y={i} width={PAGE_W - 2 * i} height={PAGE_H - 2 * i} rx={rx} className="bd-line" strokeWidth={w} strokeDasharray={dash} strokeLinecap={cap} />
  );
}

/** Render a corner motif at all four corners (motif drawn for the top-left corner). */
function Corners({ i, children }: { i: number; children: ReactNode }) {
  return (
    <>
      <g transform={`translate(${i} ${i})`}>{children}</g>
      <g transform={`translate(${PAGE_W - i} ${i}) scale(-1 1)`}>{children}</g>
      <g transform={`translate(${i} ${PAGE_H - i}) scale(1 -1)`}>{children}</g>
      <g transform={`translate(${PAGE_W - i} ${PAGE_H - i}) scale(-1 -1)`}>{children}</g>
    </>
  );
}

/** Points along the rectangle at inset `i`, every `step` px, excluding `skip` px at the corners. */
function along(i: number, step: number, skip: number) {
  const pts: { x: number; y: number; side: "t" | "b" | "l" | "r" }[] = [];
  for (let x = i + skip; x <= PAGE_W - i - skip; x += step) {
    pts.push({ x, y: i, side: "t" }, { x, y: PAGE_H - i, side: "b" });
  }
  for (let y = i + skip; y <= PAGE_H - i - skip; y += step) {
    pts.push({ x: i, y, side: "l" }, { x: PAGE_W - i, y, side: "r" });
  }
  return pts;
}

function scallopPath(i: number, r: number) {
  const w = PAGE_W - 2 * i;
  const h = PAGE_H - 2 * i;
  const nx = Math.round(w / (2 * r));
  const ny = Math.round(h / (2 * r));
  const sx = w / nx;
  const sy = h / ny;
  let d = `M${i} ${i}`;
  for (let k = 0; k < nx; k++) d += `A${sx / 2} ${r} 0 0 1 ${i + sx * (k + 1)} ${i}`;
  for (let k = 0; k < ny; k++) d += `A${r} ${sy / 2} 0 0 1 ${PAGE_W - i} ${i + sy * (k + 1)}`;
  for (let k = 0; k < nx; k++) d += `A${sx / 2} ${r} 0 0 1 ${PAGE_W - i - sx * (k + 1)} ${PAGE_H - i}`;
  for (let k = 0; k < ny; k++) d += `A${r} ${sy / 2} 0 0 1 ${i} ${PAGE_H - i - sy * (k + 1)}`;
  return d;
}

function vinePath(i: number) {
  // gentle wave following the rectangle at inset i
  const amp = 4;
  const seg = 40;
  let d = "";
  const edge = (x0: number, y0: number, x1: number, y1: number) => {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.round(len / seg));
    const ux = (x1 - x0) / len;
    const uy = (y1 - y0) / len;
    let out = `M${x0} ${y0}`;
    for (let k = 0; k < n; k++) {
      const ax = x0 + ux * (len / n) * k;
      const ay = y0 + uy * (len / n) * k;
      const bx = ax + ux * (len / n);
      const by = ay + uy * (len / n);
      const sgn = k % 2 ? 1 : -1;
      out += `Q${(ax + bx) / 2 - uy * amp * sgn} ${(ay + by) / 2 + ux * amp * sgn} ${bx} ${by}`;
    }
    return out;
  };
  d += edge(i + 90, i, PAGE_W - i - 90, i);
  d += edge(i + 90, PAGE_H - i, PAGE_W - i - 90, PAGE_H - i);
  d += edge(i, i + 90, i, PAGE_H - i - 90);
  d += edge(PAGE_W - i, i + 90, PAGE_W - i, PAGE_H - i - 90);
  return d;
}

function archPath(i: number) {
  const x0 = i + 22;
  const x1 = PAGE_W - i - 22;
  const yb = PAGE_H - i - 22;
  const ys = i + 132;
  const peak = i + 16;
  const cx = PAGE_W / 2;
  return `M${x0} ${yb}V${ys}C${x0} ${i + 60} ${cx - 150} ${i + 66} ${cx - 40} ${i + 40}C${cx - 16} ${i + 34} ${cx - 6} ${peak + 10} ${cx} ${peak}C${cx + 6} ${peak + 10} ${cx + 16} ${i + 34} ${cx + 40} ${i + 40}C${cx + 150} ${i + 66} ${x1} ${i + 60} ${x1} ${ys}V${yb}Z`;
}

function Pillar({ x, top, bottom, w = 26 }: { x: number; top: number; bottom: number; w?: number }) {
  const flutes = [0.3, 0.5, 0.7].map((k) => x + w * k);
  return (
    <g>
      <rect x={x - 4} y={top} width={w + 8} height={8} className="bd-fill-orn" fillOpacity={0.85} />
      <path d={`M${x - 2} ${top + 8}Q${x + w / 2} ${top + 22} ${x + w + 2} ${top + 8}`} className="bd-fill-orn" fillOpacity={0.5} />
      <rect x={x} y={top + 14} width={w} height={bottom - top - 34} className="bd-line" strokeWidth={1.2} />
      {flutes.map((fx) => (
        <path key={fx} d={`M${fx} ${top + 22}V${bottom - 28}`} className="bd-line" strokeWidth={0.7} />
      ))}
      {Array.from({ length: Math.floor((bottom - top - 60) / 120) }, (_, k) => (
        <Diamond key={k} x={x + w / 2} y={top + 80 + k * 120} r={4} />
      ))}
      <rect x={x - 3} y={bottom - 20} width={w + 6} height={8} className="bd-fill-orn" fillOpacity={0.7} />
      <rect x={x - 6} y={bottom - 12} width={w + 12} height={10} className="bd-fill-orn" fillOpacity={0.85} />
    </g>
  );
}

export function BorderArt({ styleId, width, opacity, inset: i }: BorderProps) {
  const w = Math.max(0.5, width);
  let art: ReactNode = null;

  switch (styleId) {
    case "none":
      art = null;
      break;
    case "single":
      art = <Rect i={i} w={w} />;
      break;
    case "double":
      art = (
        <>
          <Rect i={i} w={w} />
          <Rect i={i + 6 + w} w={Math.max(0.6, w * 0.5)} />
        </>
      );
      break;
    case "rounded":
      art = <Rect i={i} w={w} rx={22} />;
      break;
    case "dashed":
      art = (
        <>
          <Rect i={i} w={w} dash="14 7" />
          <Rect i={i + 7} w={0.7} />
        </>
      );
      break;
    case "dotted":
      art = <Rect i={i} w={w * 1.4} dash={`0 ${w * 4}`} cap="round" />;
      break;
    case "brackets": {
      const L = 70;
      art = (
        <Corners i={i}>
          <path d={`M0 ${L}V0H${L}`} className="bd-line" strokeWidth={w} />
          <path d={`M10 ${L - 24}V10H${L - 24}`} className="bd-line" strokeWidth={Math.max(0.6, w * 0.5)} />
        </Corners>
      );
      break;
    }
    case "floral-corners":
      art = (
        <>
          <Rect i={i} w={w * 0.7} />
          <Rect i={i + 6} w={0.6} />
          <Corners i={i - 4}>
            <FloralCorner size={170} />
          </Corners>
        </>
      );
      break;
    case "botanical-vine":
      art = (
        <>
          <path d={vinePath(i)} className="bd-line-orn" strokeWidth={w * 0.7} />
          {along(i, 34, 104).map((p, k) => {
            const base = p.side === "t" ? 0 : p.side === "b" ? 180 : p.side === "l" ? 90 : -90;
            return <Leaf key={k} x={p.x} y={p.y} len={13} rot={base + (k % 4 < 2 ? -40 : 40) + (k % 2 ? 180 : 0)} />;
          })}
          <Corners i={i - 2}>
            <FloralCorner size={120} />
          </Corners>
        </>
      );
      break;
    case "lotus-corners":
      art = (
        <>
          <Rect i={i} w={w} />
          <Rect i={i + 7} w={0.7} />
          <Corners i={i}>
            <Lotus x={42} y={42} rot={135} s={1.15} />
            <circle cx={84} cy={4} r={2} className="bd-fill-orn" />
            <circle cx={4} cy={84} r={2} className="bd-fill-orn" />
          </Corners>
          <Lotus x={PAGE_W / 2} y={i + 4} s={0.8} rot={180} />
          <Lotus x={PAGE_W / 2} y={PAGE_H - i - 4} s={0.8} />
        </>
      );
      break;
    case "peacock":
      art = (
        <>
          <Rect i={i} w={w * 0.8} />
          <Corners i={i}>
            <Feather x={4} y={4} len={130} rot={8} />
            <Feather x={4} y={4} len={130} rot={82} />
            <Feather x={4} y={4} len={100} rot={45} />
          </Corners>
        </>
      );
      break;
    case "filigree":
      art = (
        <>
          <Rect i={i} w={w} />
          <Rect i={i + 6} w={0.6} />
          <Corners i={i}>
            <Curl x={14} y={30} rot={-8} />
            <Curl x={30} y={14} rot={98} flip />
            <Diamond x={16} y={16} r={7} />
          </Corners>
          <g transform={`translate(${PAGE_W / 2} ${i})`}>
            <Curl x={6} y={14} s={0.8} />
            <Curl x={-6} y={14} s={0.8} flip />
            <Diamond x={0} y={0} r={6} />
          </g>
          <g transform={`translate(${PAGE_W / 2} ${PAGE_H - i}) scale(1 -1)`}>
            <Curl x={6} y={14} s={0.8} />
            <Curl x={-6} y={14} s={0.8} flip />
            <Diamond x={0} y={0} r={6} />
          </g>
        </>
      );
      break;
    case "paisley":
      art = (
        <>
          <Rect i={i} w={w * 0.8} />
          <Rect i={i + 8} w={0.6} />
          <Corners i={i}>
            <Paisley x={40} y={40} s={1.7} rot={-135} />
            <Paisley x={90} y={14} s={0.8} rot={-90} />
            <Paisley x={14} y={90} s={0.8} rot={180} />
          </Corners>
          {along(i + 4, 120, 160).map((p, k) =>
            p.side === "t" || p.side === "b" ? <Diamond key={k} x={p.x} y={p.y} r={3} /> : null,
          )}
        </>
      );
      break;
    case "mandala":
      art = (
        <>
          <Rect i={i} w={w} />
          <Rect i={i + 7} w={0.6} />
          <Corners i={i}>
            <Mandala x={0} y={0} r={92} start={90} sweep={90} />
          </Corners>
          <Mandala x={PAGE_W / 2} y={i} r={46} start={90} sweep={180} />
          <Mandala x={PAGE_W / 2} y={PAGE_H - i} r={46} start={-90} sweep={180} />
        </>
      );
      break;
    case "mughal-arch":
      art = (
        <>
          <Rect i={i} w={w} />
          <Rect i={i + 6} w={0.6} />
          <path d={archPath(i)} className="bd-line" strokeWidth={w} />
          <path d={archPath(i + 7)} className="bd-line-orn" strokeWidth={0.7} />
          <g transform={`translate(${PAGE_W / 2} ${i + 16})`}>
            <path d="M0-10V-2" className="bd-line-orn" strokeWidth={1.2} />
            <circle cy={-12} r={3} className="bd-fill-orn" />
          </g>
          <Flower x={i + 46} y={i + 46} r={14} />
          <Flower x={PAGE_W - i - 46} y={i + 46} r={14} />
          <Leaf x={i + 64} y={i + 34} len={18} rot={-20} />
          <Leaf x={PAGE_W - i - 64} y={i + 34} len={18} rot={200} />
          <Leaf x={i + 34} y={i + 66} len={18} rot={100} />
          <Leaf x={PAGE_W - i - 34} y={i + 66} len={18} rot={80} />
        </>
      );
      break;
    case "temple": {
      const top = i + 44;
      const bottom = PAGE_H - i - 8;
      art = (
        <>
          <Rect i={i} w={w} />
          <rect x={i + 8} y={i + 8} width={PAGE_W - 2 * i - 16} height={28} className="bd-fill-orn" fillOpacity={0.14} />
          <path d={`M${i + 8} ${i + 36}H${PAGE_W - i - 8}`} className="bd-line" strokeWidth={1.2} />
          {Array.from({ length: Math.floor((PAGE_W - 2 * i - 40) / 24) }, (_, k) => {
            const x = i + 22 + k * 24;
            return <path key={k} d={`M${x} ${i + 34}L${x + 8} ${i + 16}L${x + 16} ${i + 34}`} className="bd-line-orn" strokeWidth={1} />;
          })}
          {Array.from({ length: 9 }, (_, k) => (
            <Bell key={k} x={i + 80 + ((PAGE_W - 2 * i - 160) / 8) * k} y={i + 36} s={k % 2 ? 0.7 : 0.9} />
          ))}
          <Pillar x={i + 12} top={top} bottom={bottom} />
          <Pillar x={PAGE_W - i - 38} top={top} bottom={bottom} />
        </>
      );
      break;
    }
    case "scalloped":
      art = (
        <>
          <path d={scallopPath(i, 9)} className="bd-line" strokeWidth={w} />
          <Rect i={i + 14} w={0.7} />
          <Corners i={i + 14}>
            <Diamond x={0} y={0} r={6} />
          </Corners>
        </>
      );
      break;
    case "beaded":
      art = (
        <>
          <Rect i={i} w={w * 0.7} />
          {along(i + 10, 13, 0).map((p, k) => (
            <circle key={k} cx={p.x} cy={p.y} r={k % 6 === 0 ? 3 : 1.9} className={k % 6 === 0 ? "bd-fill-acc" : "bd-fill-orn"} />
          ))}
          <Rect i={i + 20} w={0.6} />
        </>
      );
      break;
    case "geometric":
      art = (
        <>
          <Rect i={i} w={w} />
          <Rect i={i + 16} w={w * 0.6} />
          {along(i + 8, 18, 8).map((p, k) => (
            <path key={k} d={`M${p.x} ${p.y - 5}L${p.x + 5} ${p.y}L${p.x} ${p.y + 5}L${p.x - 5} ${p.y}Z`} className={k % 3 === 0 ? "bd-fill-acc" : "bd-line-orn"} strokeWidth={0.9} />
          ))}
          <Corners i={i}>
            <rect x={0} y={0} width={16} height={16} className="bd-fill-orn" />
          </Corners>
        </>
      );
      break;
    default:
      art = <Rect i={i} w={w} />;
  }

  return (
    <svg className="bd-art" viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} width={PAGE_W} height={PAGE_H} aria-hidden="true" style={{ opacity }}>
      {art}
    </svg>
  );
}

/** Ornament above the document title. */
export function TitleOrnament({ kind, width = 360 }: { kind: string; width?: number }) {
  if (kind === "none") return null;
  const h = kind === "toran" ? 58 : 40;
  const cx = width / 2;
  let art: ReactNode = null;
  if (kind === "flourish") {
    art = (
      <g transform={`translate(${cx} 22)`}>
        <Curl x={8} y={4} s={0.9} />
        <Curl x={-8} y={4} s={0.9} flip />
        <Diamond x={0} y={-4} r={6} />
      </g>
    );
  } else if (kind === "lotus") {
    art = (
      <>
        <Lotus x={cx} y={24} s={0.85} />
        <path d={`M${cx - 120} 34H${cx - 44}M${cx + 44} 34H${cx + 120}`} className="bd-line-orn" strokeWidth={1} />
        <circle cx={cx - 124} cy={34} r={2} className="bd-fill-orn" />
        <circle cx={cx + 124} cy={34} r={2} className="bd-fill-orn" />
      </>
    );
  } else if (kind === "mandala") {
    art = <Mandala x={cx} y={20} r={19} start={0} sweep={360} />;
  } else if (kind === "toran") {
    const n = 6;
    const seg = (width - 20) / n;
    let d = `M10 6`;
    for (let k = 0; k < n; k++) d += `Q${10 + seg * k + seg / 2} 26 ${10 + seg * (k + 1)} 6`;
    art = (
      <>
        <path d={d} className="bd-line-orn" strokeWidth={1.4} />
        <path d={d} className="bd-line-orn" strokeWidth={4} strokeDasharray="1 7" strokeLinecap="round" transform="translate(0 4)" />
        {Array.from({ length: n + 1 }, (_, k) => (
          <Bell key={k} x={10 + seg * k} y={6} s={k === 0 || k === n ? 0.9 : 0.75} />
        ))}
        <Flower x={cx} y={14} r={7} />
      </>
    );
  }
  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} aria-hidden="true" style={{ display: "block", margin: "0 auto", overflow: "visible" }}>
      {art}
    </svg>
  );
}

export function FlourishDivider({ width = 260 }: { width?: number }) {
  return (
    <svg width={width} height={18} viewBox={`0 0 ${width} 18`} aria-hidden="true" style={{ display: "block", margin: "0 auto", overflow: "visible" }}>
      <g transform={`translate(${width / 2} 9)`}>
        <path d={`M${-width / 2 + 4} 0H-26M26 0H${width / 2 - 4}`} className="bd-line-orn" strokeWidth={1} />
        <path d="M-22 0C-30-9-42-9-46-2M22 0C30-9 42-9 46-2M-22 0C-30 9-42 9-46 2M22 0C30 9 42 9 46 2" className="bd-line-orn" strokeWidth={1.1} />
        <Diamond x={0} y={0} r={5} />
        <circle cx={-13} r={1.8} className="bd-fill-orn" />
        <circle cx={13} r={1.8} className="bd-fill-orn" />
      </g>
    </svg>
  );
}

import type { ReactNode } from "react";

/**
 * Procedural SVG ornaments. Colours come from CSS classes (palette variables), so every motif
 * recolours with the palette and stays vector-sharp in print.
 */

interface At {
  x: number;
  y: number;
  r?: number;
  s?: number;
  rot?: number;
}

const tf = ({ x, y, rot = 0, s = 1 }: At) => `translate(${x} ${y}) rotate(${rot}) scale(${s})`;

export function Flower({ x, y, r = 12, rot = 0, petals = 5 }: At & { petals?: number }) {
  const petal = `M0 0C${r * 0.62} ${-r * 0.32} ${r * 0.55} ${-r * 1.02} 0 ${-r * 1.12}C${-r * 0.55} ${-r * 1.02} ${-r * 0.62} ${-r * 0.32} 0 0Z`;
  return (
    <g transform={tf({ x, y, rot })}>
      {Array.from({ length: petals }, (_, i) => (
        <path key={i} d={petal} transform={`rotate(${(360 / petals) * i})`} className="bd-fill-acc" fillOpacity={0.88} stroke="var(--bd-ornament)" strokeWidth={0.8} />
      ))}
      {Array.from({ length: petals }, (_, i) => (
        <path key={`i${i}`} d={petal} transform={`rotate(${(360 / petals) * i + 180 / petals}) scale(0.55)`} className="bd-fill-page" fillOpacity={0.55} />
      ))}
      <circle r={r * 0.26} className="bd-fill-orn" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={`d${i}`} r={r * 0.06} cx={Math.cos((i * Math.PI) / 4) * r * 0.42} cy={Math.sin((i * Math.PI) / 4) * r * 0.42} className="bd-fill-orn" />
      ))}
    </g>
  );
}

export function Leaf({ x, y, s = 1, rot = 0, len = 18 }: At & { len?: number }) {
  return (
    <g transform={tf({ x, y, rot, s })}>
      <path d={`M0 0C${len * 0.3} ${-len * 0.28} ${len * 0.72} ${-len * 0.26} ${len} 0C${len * 0.72} ${len * 0.26} ${len * 0.3} ${len * 0.28} 0 0Z`} className="bd-fill-orn" fillOpacity={0.8} />
      <path d={`M1 0L${len * 0.86} 0`} fill="none" strokeWidth={0.6} strokeOpacity={0.7} style={{ stroke: "var(--bd-pageBg)" }} />
    </g>
  );
}

export function Bud({ x, y, rot = 0, s = 1 }: At) {
  return (
    <g transform={tf({ x, y, rot, s })}>
      <path d="M0 0C3-4 3-9 0-12-3-9-3-4 0 0Z" className="bd-fill-acc" fillOpacity={0.85} />
      <path d="M0 0C2-2 4-3 5-2M0 0C-2-2-4-3-5-2" className="bd-line-orn" strokeWidth={0.9} />
    </g>
  );
}

export function Lotus({ x, y, s = 1, rot = 0 }: At) {
  return (
    <g transform={tf({ x, y, rot, s })}>
      <path d="M0-26C9-15 9 0 0 10-9 0-9-15 0-26Z" className="bd-fill-acc" fillOpacity={0.9} stroke="var(--bd-ornament)" strokeWidth={1} />
      <path d="M-3 10C-17 8-25-4-24-15-13-12-5-3-3 10Z" className="bd-fill-acc" fillOpacity={0.7} stroke="var(--bd-ornament)" strokeWidth={1} />
      <path d="M3 10C17 8 25-4 24-15 13-12 5-3 3 10Z" className="bd-fill-acc" fillOpacity={0.7} stroke="var(--bd-ornament)" strokeWidth={1} />
      <path d="M-5 10C-24 12-34 2-36-6-22-6-12 0-5 10Z" className="bd-fill-orn" fillOpacity={0.55} />
      <path d="M5 10C24 12 34 2 36-6 22-6 12 0 5 10Z" className="bd-fill-orn" fillOpacity={0.55} />
      <path d="M0-18V4" className="bd-line-orn" strokeWidth={0.8} />
      <path d="M-26 14Q0 20 26 14" className="bd-line-orn" strokeWidth={1.4} />
      <circle cx={0} cy={18} r={1.6} className="bd-fill-orn" />
    </g>
  );
}

export function Paisley({ x, y, s = 1, rot = 0 }: At) {
  return (
    <g transform={tf({ x, y, rot, s })}>
      <path d="M0-20C15-20 21 0 12 13 4 23-12 23-16 13-20 3-13-6-4-4 3-3 4 4-1 7" className="bd-fill-orn" fillOpacity={0.18} stroke="var(--bd-ornament)" strokeWidth={1.3} />
      <path d="M0-14C9-13 13-2 7 7" className="bd-line-orn" strokeWidth={0.9} />
      <circle cx={-6} cy={9} r={2.2} className="bd-fill-acc" />
      {[-12, -4, 4].map((d) => (
        <circle key={d} cx={14 + d * 0.15} cy={d} r={1} className="bd-fill-orn" />
      ))}
    </g>
  );
}

export function Feather({ x, y, len = 120, rot = 0 }: At & { len?: number }) {
  const eyeX = len * 0.8;
  const barbs = [];
  for (let i = 10; i < len * 0.68; i += 5) {
    const h = 3 + (i / len) * 14;
    barbs.push(<path key={i} d={`M${i} 0Q${i + 4} ${-h * 0.6} ${i + 7} ${-h}M${i} 0Q${i + 4} ${h * 0.6} ${i + 7} ${h}`} className="bd-line-orn" strokeWidth={0.6} strokeOpacity={0.75} />);
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0Q${len * 0.5} -4 ${len} 0`} className="bd-line-orn" strokeWidth={1.3} />
      {barbs}
      <ellipse cx={eyeX} cy={0} rx={len * 0.16} ry={len * 0.11} className="bd-fill-orn" fillOpacity={0.9} />
      <ellipse cx={eyeX + 2} cy={0} rx={len * 0.1} ry={len * 0.07} className="bd-fill-acc" />
      <ellipse cx={eyeX + 3} cy={0} rx={len * 0.045} ry={len * 0.035} className="bd-fill-head" />
    </g>
  );
}

export function Curl({ x, y, s = 1, rot = 0, flip = false }: At & { flip?: boolean }) {
  return (
    <g transform={`${tf({ x, y, rot, s })} scale(${flip ? -1 : 1} 1)`}>
      <path d="M0 0C14-26 52-26 56 2 58 20 38 26 30 14 24 5 32-4 40 2" className="bd-line-orn" strokeWidth={1.6} />
      <path d="M8-6C18-14 30-16 40-12" className="bd-line-orn" strokeWidth={0.8} />
      <circle cx={40} cy={4} r={2} className="bd-fill-orn" />
      <Leaf x={14} y={-14} len={12} rot={-60} />
    </g>
  );
}

export function Diamond({ x, y, r = 5 }: At) {
  return <path d={`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`} className="bd-fill-orn" />;
}

/** Radial mandala centred at (x, y). `sweep` 90 = corner quarter, 180 = half, 360 = full. */
export function Mandala({ x, y, r = 80, start = 0, sweep = 90 }: At & { start?: number; sweep?: number }) {
  const rings = [0.38, 0.62, 0.84, 1];
  const petals: ReactNode[] = [];
  const count = Math.max(4, Math.round(sweep / 11.25));
  for (let i = 0; i <= count; i++) {
    const a = start + (sweep / count) * i;
    petals.push(
      <path key={`p${i}`} d={`M0 ${-r * 0.62}C${r * 0.07} ${-r * 0.72} ${r * 0.06} ${-r * 0.8} 0 ${-r * 0.86}C${-r * 0.06} ${-r * 0.8} ${-r * 0.07} ${-r * 0.72} 0 ${-r * 0.62}Z`} transform={`rotate(${a})`} className="bd-fill-acc" fillOpacity={0.8} />,
      <circle key={`d${i}`} cx={0} cy={-r * 0.5} r={r * 0.025} transform={`rotate(${a + sweep / count / 2})`} className="bd-fill-orn" />,
      <path key={`l${i}`} d={`M0 ${-r * 0.38}L0 ${-r * 0.6}`} transform={`rotate(${a})`} className="bd-line-orn" strokeWidth={0.8} />,
    );
  }
  const arc = (rr: number) => {
    const a0 = ((start - 90) * Math.PI) / 180;
    const a1 = ((start + sweep - 90) * Math.PI) / 180;
    const large = sweep > 180 ? 1 : 0;
    if (sweep >= 360) return `M${rr} 0A${rr} ${rr} 0 1 1 ${-rr} 0A${rr} ${rr} 0 1 1 ${rr} 0`;
    return `M${Math.cos(a0) * rr} ${Math.sin(a0) * rr}A${rr} ${rr} 0 ${large} 1 ${Math.cos(a1) * rr} ${Math.sin(a1) * rr}`;
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      {rings.map((k, i) => (
        <path key={k} d={arc(r * k)} className="bd-line-orn" strokeWidth={i === 3 ? 1.6 : 1} strokeDasharray={i === 2 ? "1 4" : undefined} strokeLinecap="round" />
      ))}
      {petals}
      <circle r={r * 0.16} className="bd-fill-orn" fillOpacity={0.85} />
    </g>
  );
}

export function Bell({ x, y, s = 1 }: At) {
  return (
    <g transform={tf({ x, y, s })}>
      <path d="M0 0V8" className="bd-line-orn" strokeWidth={1} />
      <path d="M-7 22C-7 13-4 8 0 8 4 8 7 13 7 22Z" className="bd-fill-orn" />
      <path d="M-9 22H9" className="bd-line-orn" strokeWidth={1.6} />
      <circle cy={25} r={2} className="bd-fill-orn" />
    </g>
  );
}

/** Flowers, buds and leaves along a corner vine; corner at (0,0), page interior toward +x/+y. */
export function FloralCorner({ size = 150 }: { size?: number }) {
  const k = size / 150;
  return (
    <g transform={`scale(${k})`}>
      <path d="M150 6C100 6 60 14 40 40 14 60 6 100 6 150" className="bd-line-orn" strokeWidth={1.4} />
      <Leaf x={112} y={8} rot={-170} len={20} />
      <Leaf x={92} y={14} rot={-20} len={16} />
      <Leaf x={8} y={112} rot={100} len={20} />
      <Leaf x={14} y={92} rot={-70} len={16} />
      <Leaf x={64} y={22} rot={-150} len={18} />
      <Leaf x={22} y={64} rot={120} len={18} />
      <Flower x={38} y={38} r={18} rot={10} />
      <Flower x={86} y={16} r={10} rot={30} />
      <Flower x={16} y={86} r={10} rot={-20} />
      <Bud x={136} y={9} rot={80} />
      <Bud x={9} y={136} rot={170} />
      <circle cx={64} cy={52} r={2} className="bd-fill-orn" />
      <circle cx={52} cy={64} r={2} className="bd-fill-orn" />
    </g>
  );
}

/** Horizontal flourish centred at (x, y). */
export function Flourish({ x, y, w = 220 }: At & { w?: number }) {
  const h = w / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-h} 0H-26M26 0H${h}`} className="bd-line-orn" strokeWidth={1} />
      <path d={`M-22 0C-30-10-44-10-48-2-50 4-44 8-40 4M22 0C30-10 44-10 48-2 50 4 44 8 40 4`} className="bd-line-orn" strokeWidth={1.3} />
      <path d={`M-22 0C-30 10-44 10-48 2M22 0C30 10 44 10 48 2`} className="bd-line-orn" strokeWidth={0.8} />
      <Diamond x={0} y={0} r={6} />
      <circle cx={-14} cy={0} r={2} className="bd-fill-orn" />
      <circle cx={14} cy={0} r={2} className="bd-fill-orn" />
      <circle cx={-h} cy={0} r={2} className="bd-fill-orn" />
      <circle cx={h} cy={0} r={2} className="bd-fill-orn" />
    </g>
  );
}

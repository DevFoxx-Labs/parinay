import type { CSSProperties } from "react";
import type { PhotoCrop } from "@/lib/biodata/schema";
import type { BiodataDesign } from "@/lib/design/types";
import { Flower, Leaf } from "./motifs";

interface PhotoFrameProps {
  photo: BiodataDesign["photo"];
  /** base width in px for size "md" */
  base: number;
  src: string | null;
  crop: PhotoCrop;
  monogram: string;
  alt: string;
  /** force a shape (e.g. sidebar layouts) */
  shapeOverride?: string;
}

const SIZE_K = { sm: 0.82, md: 1, lg: 1.18 } as const;

function scallopClip(n = 18) {
  // polygon approximating a scalloped circle
  const pts: string[] = [];
  const steps = n * 6;
  for (let k = 0; k < steps; k++) {
    const a = (k / steps) * Math.PI * 2;
    const r = 46 + 4 * Math.abs(Math.cos((a * n) / 2));
    pts.push(`${50 + r * Math.cos(a)}% ${50 + r * Math.sin(a)}%`);
  }
  return `polygon(${pts.join(",")})`;
}

const SCALLOP = scallopClip();

export function PhotoFrame({ photo, base, src, crop, monogram, alt, shapeOverride }: PhotoFrameProps) {
  const frame = shapeOverride ?? photo.frameId;
  const w = Math.round(base * SIZE_K[photo.size]);
  const square = frame === "circle" || frame === "scalloped" || frame === "floral";
  const h = square ? w : Math.round(w * 1.25);
  const ring = photo.ringWidth;

  const radius: Record<string, string> = {
    circle: "50%",
    floral: "50%",
    oval: "50% / 50%",
    rectangle: "2px",
    rounded: "18px",
    arch: `${w / 2}px ${w / 2}px 10px 10px / ${w / 2}px ${w / 2}px 10px 10px`,
    ornamental: `${w / 2}px ${w / 2}px 10px 10px / ${w / 2}px ${w / 2}px 10px 10px`,
    scalloped: "0",
    polaroid: "2px",
  };

  const ringShadow = ring
    ? `0 0 0 ${ring}px var(--bd-ornament), 0 0 0 ${ring + 3}px var(--bd-pageBg), 0 0 0 ${ring + 4}px color-mix(in srgb, var(--bd-ornament) 70%, transparent)`
    : "";
  const soft = photo.shadow ? "0 10px 24px -8px rgb(0 0 0 / 0.35)" : "";
  const boxShadow = [ringShadow, soft].filter(Boolean).join(", ") || "none";

  const inner: CSSProperties = {
    borderRadius: radius[frame] ?? "12px",
    clipPath: frame === "scalloped" ? SCALLOP : undefined,
    boxShadow: frame === "scalloped" || frame === "polaroid" ? undefined : boxShadow,
  };

  const image = src ? (
    // eslint-disable-next-line @next/next/no-img-element -- on-device data URL, never a remote image
    <img
      src={src}
      alt={alt}
      draggable={false}
      style={{ objectPosition: `50% ${crop.y}%`, transform: `scale(${crop.zoom})`, transformOrigin: `50% ${crop.y}%` }}
    />
  ) : (
    <span className="bd-monogram" style={{ fontSize: w * 0.3 }} aria-hidden="true">
      {monogram}
    </span>
  );

  if (frame === "polaroid") {
    return (
      <div className="bd-photo" style={{ width: w + 20, height: h + 46, transform: "rotate(-2deg)" }}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", boxShadow: "0 10px 26px -8px rgb(0 0 0 / 0.35)", borderRadius: 3 }} />
        <div className="bd-photo-inner" style={{ inset: "10px 10px 36px 10px" }}>
          {image}
        </div>
      </div>
    );
  }

  return (
    <div className="bd-photo" style={{ width: w, height: h }}>
      {frame === "scalloped" && (
        <div aria-hidden="true" style={{ position: "absolute", inset: -ring - 2, clipPath: SCALLOP, background: "var(--bd-ornament)" }} />
      )}
      <div className="bd-photo-inner" style={inner}>
        {image}
      </div>
      {frame === "ornamental" && (
        <svg aria-hidden="true" viewBox={`0 0 ${w + 40} ${h + 40}`} width={w + 40} height={h + 40} style={{ position: "absolute", left: -20, top: -20, overflow: "visible" }}>
          <path
            d={`M10 ${h + 30}V${w / 2 + 20}A${w / 2 + 10} ${w / 2 + 10} 0 0 1 ${w + 30} ${w / 2 + 20}V${h + 30}Z`}
            className="bd-line-orn"
            strokeWidth={1.2}
            strokeDasharray="2 4"
            strokeLinecap="round"
          />
          <circle cx={(w + 40) / 2} cy={4} r={4} className="bd-fill-orn" />
          <path d={`M${(w + 40) / 2 - 16} 12Q${(w + 40) / 2} 2 ${(w + 40) / 2 + 16} 12`} className="bd-line-orn" strokeWidth={1.2} />
        </svg>
      )}
      {frame === "floral" && (
        <svg aria-hidden="true" viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <g transform={`translate(${w * 0.1} ${h * 0.88})`}>
            <Leaf x={-4} y={-6} len={22} rot={-150} />
            <Leaf x={8} y={6} len={20} rot={30} />
            <Flower x={0} y={0} r={w * 0.09} />
            <Flower x={w * 0.14} y={-w * 0.02} r={w * 0.055} rot={20} />
          </g>
          <g transform={`translate(${w * 0.9} ${h * 0.12})`}>
            <Leaf x={4} y={6} len={20} rot={30} />
            <Leaf x={-8} y={-6} len={18} rot={-150} />
            <Flower x={0} y={0} r={w * 0.07} rot={15} />
          </g>
        </svg>
      )}
    </div>
  );
}

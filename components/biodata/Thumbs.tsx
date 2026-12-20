import type { CSSProperties } from "react";
import { initials } from "@/lib/biodata/schema";
import { SURFACE_BY_ID } from "@/lib/design/catalog";
import { resolveCssVars } from "@/lib/design/compose";
import type { BiodataDesign } from "@/lib/design/types";
import "./biodata.css";
import { BorderArt, contentInsets, TitleOrnament } from "./BorderArt";
import { Scaled } from "./Scaled";

/**
 * Lightweight page thumbnail: real surface, pattern, border and title ornament,
 * with skeleton bars instead of full content (keeps galleries fast).
 */
export function MiniPage({ design, scale = 0.16, name }: { design: BiodataDesign; scale?: number; name?: string }) {
  const vars = resolveCssVars(design) as CSSProperties;
  const ins = contentInsets(design.border.styleId, design.border.inset);
  const surface = SURFACE_BY_ID.get(design.surfaceId)?.css ?? "var(--bd-pageBg)";
  const bar = (w: string, h = 14, color = "var(--bd-secondaryText)", o = 0.28): CSSProperties => ({ width: w, height: h, borderRadius: 7, background: color, opacity: o });
  const sidebar = design.layoutId === "L03";
  const arch = design.layoutId === "L05";
  return (
    <Scaled scale={scale}>
      <div className="bd-page" style={vars} aria-hidden="true">
        <div className="bd-surface" style={{ background: surface }} />
        <div className="bd-pattern" />
        <BorderArt styleId={design.border.styleId} width={design.border.width} opacity={design.border.opacity} inset={design.border.inset} />
        <div className="bd-content" style={{ top: ins.top, right: ins.right, bottom: ins.bottom, left: ins.left, gap: 22, alignItems: "center" }}>
          {sidebar ? (
            <div style={{ display: "grid", gridTemplateColumns: "34% 1fr", gap: 30, width: "100%", height: "100%" }}>
              <div style={{ background: "var(--bd-accent)", borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, padding: 30 }}>
                <div style={{ width: 150, height: 150, borderRadius: "50%", background: "var(--bd-onAccent)", opacity: 0.35 }} />
                <div style={bar("80%", 24, "var(--bd-onAccent)", 0.6)} />
                {[70, 85, 60, 75].map((w) => <div key={w} style={bar(`${w}%`, 12, "var(--bd-onAccent)", 0.35)} />)}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingTop: 20 }}>
                <div style={bar("60%", 30, "var(--bd-heading)", 0.7)} />
                {[90, 70, 80, 60, 85, 75, 65].map((w, k) => <div key={k} style={bar(`${w}%`)} />)}
              </div>
            </div>
          ) : (
            <>
              <TitleOrnament kind={design.ornaments.title} width={360} />
              <div className="bd-doc-title">{name ?? "Marriage Biodata"}</div>
              <div style={{ display: "flex", gap: 30, alignItems: "center", width: "100%", justifyContent: arch ? "flex-start" : "center", flexDirection: arch ? "row" : "column" }}>
                <div
                  style={{
                    width: arch ? 210 : 170,
                    height: arch ? 260 : 170,
                    borderRadius: arch ? "105px 105px 10px 10px" : "50%",
                    background: "linear-gradient(160deg, color-mix(in srgb, var(--bd-accent) 35%, var(--bd-cardBg)), color-mix(in srgb, var(--bd-ornament) 40%, var(--bd-cardBg)))",
                    boxShadow: "0 0 0 4px var(--bd-ornament)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span className="bd-monogram" style={{ fontSize: 60 }}>{initials(name ?? "V P")}</span>
                </div>
                <div style={{ flex: arch ? 1 : undefined, display: "flex", flexDirection: "column", gap: 16, alignItems: "center", width: arch ? undefined : "100%" }}>
                  <div style={bar("70%", 34, "var(--bd-heading)", 0.75)} />
                  <div style={bar("55%", 14)} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, width: "100%", marginTop: 10 }}>
                {[0, 1].map((c) => (
                  <div key={c} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div style={bar("60%", 22, c === 0 && arch ? "var(--bd-accent)" : "var(--bd-heading)", 0.7)} />
                    {[90, 75, 85, 65, 80].map((w, k) => <div key={k} style={bar(`${w}%`)} />)}
                    <div style={{ ...bar("50%", 22, "var(--bd-heading)", 0.7), marginTop: 12 }} />
                    {[80, 70, 90].map((w, k) => <div key={k} style={bar(`${w}%`)} />)}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Scaled>
  );
}

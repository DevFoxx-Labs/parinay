import type { IconKey } from "@/lib/biodata/schema";
import type { SectionDivider, SectionStyle } from "@/lib/design/types";
import { Icon, type IconName } from "@/components/ui/Icon";
import { FlourishDivider } from "./BorderArt";

const ICON_MAP: Record<IconKey, IconName> = {
  user: "user",
  calendar: "calendar",
  ruler: "ruler",
  location: "location",
  heart: "heart",
  language: "language",
  star: "star",
  graduation: "graduation",
  briefcase: "briefcase",
  building: "building",
  money: "money",
  family: "family",
  home: "homeAlt",
  leaf: "leaf",
  sparkle: "sparkle",
  phone: "phone",
  mail: "mail",
  clock: "clock",
  info: "info",
};

export interface Row {
  key: string;
  icon: IconKey;
  label: string;
  value: string;
  long: boolean;
}

interface SectionProps {
  title: string;
  icon: IconKey;
  rows: Row[];
  style: SectionStyle;
  variant?: "default" | "accent";
  /** force a row layout (e.g. long paragraph sections) */
  layout?: SectionStyle["infoLayout"];
  paragraph?: boolean;
  hideHeading?: boolean;
}

export function Section({ title, icon, rows, style, variant = "default", layout, paragraph, hideHeading }: SectionProps) {
  if (!rows.length) return null;
  const info = layout ?? style.infoLayout;
  return (
    <section
      className="bd-section"
      data-bg={variant === "accent" ? "card" : style.background}
      data-corners={style.corners}
      data-spacing={style.spacing}
      data-variant={variant}
    >
      {style.corners === "ornamental" && style.background !== "transparent" && (
        <>
          <span className="bd-corner-gem" style={{ left: -4, top: -4 }} />
          <span className="bd-corner-gem" style={{ right: -4, top: -4 }} />
          <span className="bd-corner-gem" style={{ left: -4, bottom: -4 }} />
          <span className="bd-corner-gem" style={{ right: -4, bottom: -4 }} />
        </>
      )}
      {!hideHeading && (
        <h3 className="bd-sec-head" data-style={style.heading}>
          {style.heading !== "plain" || variant === "accent" ? <Icon name={ICON_MAP[icon]} size={18} className="bd-sec-icon" /> : null}
          <span>{title}</span>
          {style.heading === "ornamental" && <span className="bd-sec-rule" aria-hidden="true" />}
        </h3>
      )}
      {paragraph ? (
        <div className="bd-rows" data-layout="paragraph">
          {rows.map((r) => (
            <p key={r.key} className="bd-para">
              {r.value}
            </p>
          ))}
        </div>
      ) : (
        <div className="bd-rows" data-layout={info}>
          {rows.map((r) => (
            <div key={r.key} className="bd-row" data-long={r.long}>
              {info === "icon-value" && (
                <span className="bd-row-icon">
                  <Icon name={ICON_MAP[r.icon]} size={15} />
                </span>
              )}
              {info === "label-value" ? (
                <>
                  <span className="bd-label">{r.label}</span>
                  <span className="bd-value">{r.value}</span>
                </>
              ) : (
                <span>
                  <span className="bd-label">{r.label}</span>
                  <span className="bd-value" style={{ display: "block" }}>{r.value}</span>
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function Divider({ kind, flourish }: { kind: SectionDivider; flourish?: boolean }) {
  if (kind === "none") return null;
  if (kind === "floral") return flourish === false ? null : <div className="bd-divider" data-kind="floral"><FlourishDivider width={200} /></div>;
  return <div className="bd-divider" data-kind={kind} aria-hidden="true" />;
}

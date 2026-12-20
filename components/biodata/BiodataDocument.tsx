import "./biodata.css";
import type { CSSProperties, ReactNode } from "react";
import { DOC_STRINGS, SECTION_BY_ID, initials, sectionRows, type BiodataProfile, type SectionDef } from "@/lib/biodata/schema";
import { SURFACE_BY_ID } from "@/lib/design/catalog";
import { pageCount, resolveCssVars } from "@/lib/design/compose";
import type { BiodataDesign } from "@/lib/design/types";
import { BorderArt, contentInsets, FlourishDivider, PAGE_H, PAGE_W, TitleOrnament } from "./BorderArt";
import { PhotoFrame } from "./PhotoFrame";
import { Divider, Section } from "./Section";
import { Icon } from "@/components/ui/Icon";

export interface BiodataDocumentProps {
  design: BiodataDesign;
  profile: BiodataProfile;
  photoSrc: string | null;
  /** render sample text faded (user hasn't typed yet) */
  ghost?: boolean;
  /** render only this page (0-based); default renders all pages */
  page?: number;
  /** fixed "today" for deterministic age in previews/tests */
  today?: Date;
}

type SecId = SectionDef["id"];

interface Ctx {
  d: BiodataDesign;
  p: BiodataProfile;
  src: string | null;
  lang: BiodataDesign["language"];
  today: Date;
}

// ---------------------------------------------------------------- building blocks
function Sec({ ctx, id, variant, paragraph, layout }: { ctx: Ctx; id: SecId; variant?: "default" | "accent"; paragraph?: boolean; layout?: "label-value" | "two-column" | "icon-value" }) {
  const def = SECTION_BY_ID.get(id)!;
  const rows = sectionRows(id, ctx.p.values, ctx.lang, ctx.today);
  const isPara = paragraph ?? (id === "about" || id === "partner");
  return <Section title={def.title[ctx.lang]} icon={def.icon} rows={rows} style={ctx.d.section} variant={variant} paragraph={isPara} layout={layout} />;
}

function hasRows(ctx: Ctx, id: SecId) {
  return sectionRows(id, ctx.p.values, ctx.lang, ctx.today).length > 0;
}

/** Sections stacked with the chosen divider between them. */
function Stack({ ctx, ids, gap = 14, accentFirst = false }: { ctx: Ctx; ids: SecId[]; gap?: number; accentFirst?: boolean }) {
  const visible = ids.filter((id) => hasRows(ctx, id));
  const spacing = ctx.d.section.spacing === "compact" ? 0.7 : ctx.d.section.spacing === "spacious" ? 1.3 : 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: gap * spacing, minWidth: 0 }}>
      {visible.map((id, k) => (
        <div key={id} style={{ display: "contents" }}>
          {k > 0 && <Divider kind={ctx.d.section.divider} flourish={ctx.d.ornaments.dividerFlourish} />}
          <Sec ctx={ctx} id={id} variant={accentFirst && k === 0 ? "accent" : "default"} />
        </div>
      ))}
    </div>
  );
}

function Title({ ctx, align = "center", ornamentWidth = 360 }: { ctx: Ctx; align?: "center" | "left"; ornamentWidth?: number }) {
  const v = ctx.p.values;
  const title = v.documentTitle?.trim() || DOC_STRINGS.title[ctx.lang];
  return (
    <div style={{ textAlign: align }}>
      {align === "center" && <TitleOrnament kind={ctx.d.ornaments.title} width={ornamentWidth} />}
      {v.invocation?.trim() && <div className="bd-invocation" style={{ textAlign: align, marginTop: 2 }}>{v.invocation}</div>}
      <div className="bd-doc-title" style={{ textAlign: align, marginTop: 2 }}>{title}</div>
    </div>
  );
}

function Name({ ctx, size, align = "center" }: { ctx: Ctx; size?: number; align?: "center" | "left" }) {
  const v = ctx.p.values;
  return (
    <div style={{ textAlign: align }}>
      <div className="bd-name" style={size ? { fontSize: `calc(${size}px * var(--bd-heading-scale, 1))` } : undefined}>
        {v.fullName?.trim() || (ctx.lang === "hi" ? "आपका नाम" : "Your Name")}
      </div>
      {v.tagline?.trim() && (
        <p className="bd-tagline" style={{ marginTop: 6 }}>
          “{v.tagline}”
        </p>
      )}
    </div>
  );
}

function Photo({ ctx, base, shape }: { ctx: Ctx; base: number; shape?: string }) {
  return (
    <PhotoFrame
      photo={ctx.d.photo}
      base={base}
      src={ctx.src}
      crop={ctx.p.photoCrop}
      monogram={initials(ctx.p.values.fullName)}
      alt={ctx.p.values.fullName ? `Photo of ${ctx.p.values.fullName}` : "Photo"}
      shapeOverride={shape}
    />
  );
}

function ContactLine({ ctx }: { ctx: Ctx }) {
  const rows = sectionRows("contact", ctx.p.values, ctx.lang, ctx.today);
  if (!rows.length) return null;
  const icons = { phone: "phone", email: "mail", address: "homeAlt" } as const;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 18px", fontSize: "0.92em", color: "var(--bd-text)" }}>
      {rows.map((r) => (
        <span key={r.key} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ color: "var(--bd-accent)", display: "inline-flex" }}>
            <Icon name={icons[r.key as keyof typeof icons] ?? "info"} size={14} />
          </span>
          {r.value}
        </span>
      ))}
    </div>
  );
}

const Row2 = ({ children, cols = "1fr 1fr", gap = 26 }: { children: ReactNode; cols?: string; gap?: number }) => (
  <div style={{ display: "grid", gridTemplateColumns: cols, gap, alignItems: "start" }}>{children}</div>
);

// ---------------------------------------------------------------- layouts
function L01(ctx: Ctx): ReactNode[] {
  return [
    <>
      <Title ctx={ctx} />
      <div style={{ display: "flex", justifyContent: "center", margin: "14px 0 12px" }}>
        <Photo ctx={ctx} base={150} />
      </div>
      <Name ctx={ctx} size={36} />
      <div style={{ margin: "10px 0 16px" }}>
        <FlourishDivider width={240} />
      </div>
      <Row2>
        <Stack ctx={ctx} ids={["personal", "birth"]} />
        <Stack ctx={ctx} ids={["career", "family", "lifestyle"]} />
      </Row2>
      <div style={{ marginTop: 14 }}>
        <Row2>
          <Stack ctx={ctx} ids={["about"]} />
          <Stack ctx={ctx} ids={["partner"]} />
        </Row2>
      </div>
      <div style={{ marginTop: "auto", paddingTop: 12 }}>
        <ContactLine ctx={ctx} />
      </div>
    </>,
  ];
}

function L02(ctx: Ctx): ReactNode[] {
  return [
    <>
      <Title ctx={ctx} />
      <div style={{ margin: "8px 0 18px" }}>
        <Name ctx={ctx} size={36} />
      </div>
      <Row2 cols="250px 1fr" gap={28}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "stretch" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Photo ctx={ctx} base={190} />
          </div>
          <Stack ctx={ctx} ids={["personal", "birth", "contact"]} />
        </div>
        <Stack ctx={ctx} ids={["career", "family", "lifestyle", "about", "partner"]} />
      </Row2>
    </>,
  ];
}

function L03(ctx: Ctx): ReactNode[] {
  const sidebar: CSSProperties = {
    // re-map colours so everything in the sidebar reads on the accent background
    ["--bd-text" as string]: "var(--bd-onAccent)",
    ["--bd-heading" as string]: "var(--bd-onAccent)",
    ["--bd-secondaryText" as string]: "color-mix(in srgb, var(--bd-onAccent) 76%, var(--bd-accent))",
    ["--bd-sectionHeadingBg" as string]: "color-mix(in srgb, var(--bd-onAccent) 14%, var(--bd-accent))",
    ["--bd-sectionHeadingText" as string]: "var(--bd-onAccent)",
    ["--bd-cardBg" as string]: "color-mix(in srgb, var(--bd-onAccent) 8%, var(--bd-accent))",
    background: "var(--bd-accent)",
    borderRadius: ctx.d.section.corners === "square" ? 2 : 16,
    padding: "26px 20px",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    alignSelf: "stretch",
    boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--bd-ornament) 60%, transparent)",
  };
  const sideStyle = { ...ctx.d.section, background: "transparent" as const };
  const sctx = { ...ctx, d: { ...ctx.d, section: sideStyle } };
  return [
    <Row2 key="l3" cols="268px 1fr" gap={30}>
      <div style={sidebar}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Photo ctx={ctx} base={170} />
        </div>
        <Name ctx={ctx} size={30} />
        <Stack ctx={sctx} ids={["personal", "contact"]} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingTop: 8 }}>
        <Title ctx={ctx} align="left" />
        <Stack ctx={ctx} ids={["career", "family", "birth", "lifestyle", "about", "partner"]} />
      </div>
    </Row2>,
  ];
}

function L04(ctx: Ctx): ReactNode[] {
  return [
    <>
      <Title ctx={ctx} />
      <div style={{ display: "flex", justifyContent: "center", margin: "12px 0" }}>
        <Photo ctx={ctx} base={210} />
      </div>
      <Name ctx={ctx} size={38} />
      <div style={{ margin: "10px 0 16px" }}>
        <FlourishDivider width={260} />
      </div>
      <Row2>
        <Stack ctx={ctx} ids={["personal", "career", "lifestyle"]} />
        <Stack ctx={ctx} ids={["family", "birth", "about", "partner"]} />
      </Row2>
      <div style={{ marginTop: "auto", paddingTop: 12 }}>
        <ContactLine ctx={ctx} />
      </div>
    </>,
  ];
}

function L05(ctx: Ctx): ReactNode[] {
  return [
    <>
      <Title ctx={ctx} ornamentWidth={420} />
      <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", gap: 22, alignItems: "center", marginTop: 10 }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Photo ctx={ctx} base={170} />
        </div>
        <div>
          <Name ctx={ctx} size={40} />
          <div style={{ marginTop: 10 }}>
            <FlourishDivider width={220} />
          </div>
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <Row2 cols="290px 1fr" gap={24}>
          <Stack ctx={ctx} ids={["personal", "birth", "lifestyle"]} gap={12} accentFirst />
          <Stack ctx={ctx} ids={["career", "family"]} gap={12} />
        </Row2>
      </div>
      <div style={{ marginTop: 12 }}>
        <Row2 gap={24}>
          <Stack ctx={ctx} ids={["about"]} />
          <Stack ctx={ctx} ids={["partner"]} />
        </Row2>
      </div>
      <div style={{ marginTop: "auto", paddingTop: 8 }}>
        <ContactLine ctx={ctx} />
      </div>
    </>,
  ];
}

function L06(ctx: Ctx): ReactNode[] {
  const cardStyle = { ...ctx.d.section, background: ctx.d.section.background === "transparent" ? ("card" as const) : ctx.d.section.background };
  const cctx = { ...ctx, d: { ...ctx.d, section: cardStyle } };
  return [
    <>
      <Title ctx={ctx} />
      <div style={{ display: "flex", justifyContent: "center", margin: "14px 0 10px" }}>
        <Photo ctx={ctx} base={180} shape={["circle", "oval", "floral", "scalloped"].includes(ctx.d.photo.frameId) ? undefined : "floral"} />
      </div>
      <Name ctx={ctx} size={36} />
      <div style={{ marginTop: 18 }}>
        <Row2 gap={18}>
          <Stack ctx={cctx} ids={["personal", "birth", "lifestyle"]} gap={14} />
          <Stack ctx={cctx} ids={["career", "family"]} gap={14} />
        </Row2>
      </div>
      <div style={{ marginTop: 16 }}>
        <Row2 gap={18}>
          <Stack ctx={cctx} ids={["about"]} />
          <Stack ctx={cctx} ids={["partner"]} />
        </Row2>
      </div>
      <div style={{ marginTop: "auto", paddingTop: 10 }}>
        <ContactLine ctx={ctx} />
      </div>
    </>,
  ];
}

function L07(ctx: Ctx): ReactNode[] {
  const v = ctx.p.values;
  const title = v.documentTitle?.trim() || DOC_STRINGS.title[ctx.lang];
  const about = sectionRows("about", v, ctx.lang, ctx.today)[0];
  return [
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 230px", gap: 30, alignItems: "end" }}>
        <div>
          {v.invocation?.trim() && <div className="bd-invocation" style={{ textAlign: "left", marginBottom: 6 }}>{v.invocation}</div>}
          <div className="bd-kicker">{title}</div>
          <div className="bd-name" style={{ fontSize: "calc(54px * var(--bd-heading-scale, 1))", marginTop: 14, lineHeight: 1 }}>
            {v.fullName?.trim() || (ctx.lang === "hi" ? "आपका नाम" : "Your Name")}
          </div>
          {v.tagline?.trim() && <p className="bd-tagline" style={{ marginTop: 12, fontSize: "calc(17px * var(--bd-body-scale, 1))" }}>{v.tagline}</p>}
          {about && <p className="bd-para" style={{ marginTop: 14, maxWidth: 400 }}>{about.value}</p>}
        </div>
        <Photo ctx={ctx} base={200} shape={["circle", "scalloped", "floral"].includes(ctx.d.photo.frameId) ? "rectangle" : undefined} />
      </div>
      <div style={{ height: 2, background: "var(--bd-heading)", margin: "24px 0 4px" }} />
      <div style={{ height: 1, background: "var(--bd-border)", marginBottom: 20 }} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        <Stack ctx={ctx} ids={["personal", "birth"]} />
        <Stack ctx={ctx} ids={["career", "lifestyle"]} />
        <Stack ctx={ctx} ids={["family"]} />
      </div>
      <div style={{ marginTop: 20 }}>
        <Stack ctx={ctx} ids={["partner"]} />
      </div>
      <div style={{ marginTop: "auto", paddingTop: 12 }}>
        <ContactLine ctx={ctx} />
      </div>
    </>,
  ];
}

function L08(ctx: Ctx): ReactNode[] {
  return [
    <>
      <Title ctx={ctx} />
      <div style={{ display: "flex", justifyContent: "center", margin: "14px 0 10px" }}>
        <Photo ctx={ctx} base={190} />
      </div>
      <Name ctx={ctx} size={40} />
      <div style={{ margin: "12px 0 18px" }}>
        <FlourishDivider width={260} />
      </div>
      <Row2>
        <Stack ctx={ctx} ids={["personal", "birth"]} />
        <Stack ctx={ctx} ids={["career", "about"]} />
      </Row2>
    </>,
    <>
      <div style={{ textAlign: "center" }}>
        <div className="bd-doc-title" style={{ fontSize: "calc(26px * var(--bd-heading-scale, 1))" }}>{ctx.p.values.fullName?.trim() || "Your Name"}</div>
        <div style={{ margin: "8px 0 22px" }}>
          <FlourishDivider width={220} />
        </div>
      </div>
      <Row2>
        <Stack ctx={ctx} ids={["family"]} />
        <Stack ctx={ctx} ids={["lifestyle", "contact"]} />
      </Row2>
      <div style={{ marginTop: 18 }}>
        <Stack ctx={ctx} ids={["partner"]} />
      </div>
      <div style={{ marginTop: "auto" }}>
        <TitleOrnament kind={ctx.d.ornaments.title === "none" ? "flourish" : ctx.d.ornaments.title} width={300} />
      </div>
    </>,
  ];
}

const LAYOUT_RENDER: Record<BiodataDesign["layoutId"], (ctx: Ctx) => ReactNode[]> = { L01, L02, L03, L04, L05, L06, L07, L08 };

// ---------------------------------------------------------------- page
export function BiodataPage({ design, children, ghost, index }: { design: BiodataDesign; children: ReactNode; ghost?: boolean; index: number }) {
  const vars = resolveCssVars(design) as CSSProperties;
  const ins = contentInsets(design.border.styleId, design.border.inset);
  const surface = SURFACE_BY_ID.get(design.surfaceId)?.css ?? "var(--bd-pageBg)";
  return (
    <div className="bd-page" style={vars} data-ghost={ghost ? "true" : undefined} data-page={index} lang={design.language}>
      <div className="bd-surface" style={{ background: surface }} />
      <div className="bd-pattern" />
      <BorderArt styleId={design.border.styleId} width={design.border.width} opacity={design.border.opacity} inset={design.border.inset} />
      <div className="bd-content" data-bd-content style={{ top: ins.top, right: ins.right, bottom: ins.bottom, left: ins.left }}>
        {children}
      </div>
    </div>
  );
}

export function BiodataDocument({ design, profile, photoSrc, ghost, page, today }: BiodataDocumentProps) {
  const ctx: Ctx = { d: design, p: profile, src: photoSrc, lang: design.language, today: today ?? new Date() };
  const pages = LAYOUT_RENDER[design.layoutId](ctx).slice(0, pageCount(design));
  const list = page === undefined ? pages.map((node, i) => ({ node, i })) : [{ node: pages[Math.min(page, pages.length - 1)], i: page }];
  return (
    <>
      {list.map(({ node, i }) => (
        <BiodataPage key={i} design={design} ghost={ghost} index={i}>
          {node}
        </BiodataPage>
      ))}
    </>
  );
}

export { PAGE_W, PAGE_H };

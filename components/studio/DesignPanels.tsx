"use client";

import { memo, useMemo, useState, type CSSProperties } from "react";
import { BiodataDocument } from "@/components/biodata/BiodataDocument";
import { BorderArt, TitleOrnament } from "@/components/biodata/BorderArt";
import { PhotoFrame } from "@/components/biodata/PhotoFrame";
import { Section } from "@/components/biodata/Section";
import { Scaled } from "@/components/biodata/Scaled";
import { MiniPage } from "@/components/biodata/Thumbs";
import { Button } from "@/components/ui/Button";
import { PanelCard, Segmented, Slider, Toggle } from "@/components/ui/Controls";
import { Icon } from "@/components/ui/Icon";
import { initials, type BiodataProfile } from "@/lib/biodata/schema";
import { PLACEHOLDER_PROFILE } from "@/lib/biodata/samples";
import type { DesignTab } from "@/lib/biodata/steps";
import { BORDERS, LAYOUTS, PHOTO_FRAMES, SECTION_OPTIONS, SECTION_PRESETS, SURFACES, TITLE_ORNAMENTS } from "@/lib/design/catalog";
import { applyPalette, applyTheme, designWarnings, resolveCssVars, setColor, setLanguage, themeToDesign, variationsFor } from "@/lib/design/compose";
import { contrastRatio } from "@/lib/design/contrast";
import { FONTS, pairsFor } from "@/lib/design/fonts";
import { getPalette, PALETTES } from "@/lib/design/palettes";
import { PATTERNS, patternImage } from "@/lib/design/patterns";
import { COLLECTIONS, THEMES } from "@/lib/design/themes";
import type { BiodataDesign, ColorRole, SectionStyle, ThemeCollection } from "@/lib/design/types";
import { updateDesign } from "@/lib/store/studio";
import { OptionTile, TileGrid } from "./OptionTile";
import { isProfileEmpty, usePhotoSrc, useProfile } from "./hooks";

// ---------------------------------------------------------------- shared
const Vars = ({ design, children, className = "", style }: { design: BiodataDesign; children: React.ReactNode; className?: string; style?: CSSProperties }) => (
  <div className={className} style={{ ...(resolveCssVars(design) as CSSProperties), ...style }}>
    {children}
  </div>
);

/** Small page-shaped thumbnail of a whole design. */
const ThemeThumb = memo(function ThemeThumb({ design, name }: { design: BiodataDesign; name?: string }) {
  return <MiniPage design={design} scale={0.15} name={name} />;
});

// ---------------------------------------------------------------- Themes
function ThemesPanel({ design, onShowAll }: { design: BiodataDesign; onShowAll?: (t: DesignTab) => void }) {
  const [collection, setCollection] = useState<ThemeCollection | "all">("all");
  const [q, setQ] = useState("");
  const themes = useMemo(() => {
    const query = q.trim().toLowerCase();
    return THEMES.filter((t) => (collection === "all" || t.collection === collection) && (!query || `${t.name} ${t.description} ${t.collection}`.toLowerCase().includes(query)));
  }, [collection, q]);
  const designs = useMemo(() => new Map(THEMES.map((t) => [t.id, themeToDesign(t, design.language)])), [design.language]);
  const variations = useMemo(() => variationsFor(design), [design]);

  return (
    <div className="flex flex-col gap-4">
      <PanelCard
        title="Themes"
        badge={`${THEMES.length} Premium Themes`}
        action={
          <label className="relative block">
            <span className="sr-only">Search themes</span>
            <Icon name="search" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ui-muted" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search themes…"
              className="h-10 w-44 rounded-full border border-ui-border-strong/70 bg-white pl-9 pr-3 text-sm focus:border-ui-primary focus:outline-none sm:w-56"
            />
          </label>
        }
      >
        <div role="radiogroup" aria-label="Theme collection" className="mb-4 flex flex-wrap gap-2">
          {[{ id: "all" as const, name: "All" }, ...COLLECTIONS].map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={collection === c.id}
              onClick={() => setCollection(c.id)}
              className={`h-9 rounded-full px-4 text-sm transition ${collection === c.id ? "bg-ui-primary text-white shadow-sm" : "bg-white text-ui-text ring-1 ring-inset ring-ui-border-strong/70 hover:bg-ui-surface-2"}`}
            >
              {c.name}
            </button>
          ))}
        </div>
        {themes.length === 0 ? (
          <p className="rounded-xl bg-ui-surface-2 p-6 text-center text-sm text-ui-muted">No themes match “{q}”. Try “floral”, “gold” or “modern”.</p>
        ) : (
          <TileGrid label="Themes" min={124}>
            {themes.map((t) => (
              <OptionTile key={t.id} selected={design.themeId === t.id} onSelect={() => updateDesign((d) => applyTheme(d, t.id))} label={t.name}>
                <ThemeThumb design={designs.get(t.id)!} />
              </OptionTile>
            ))}
          </TileGrid>
        )}
      </PanelCard>

      <PanelCard title="Quick variations" badge="One click" action={onShowAll && <Button size="sm" variant="ghost" icon="arrowRight" onClick={() => onShowAll("borders")}>All borders</Button>}>
        <p className="-mt-2 mb-3 text-sm text-ui-muted">Same colours, fonts and layout — try a different border and pattern.</p>
        <TileGrid label="Variations" min={110}>
          {variations.map((v) => (
            <OptionTile
              key={v.id}
              selected={design.border.styleId === v.design.border.styleId && design.backgroundPattern.patternId === v.design.backgroundPattern.patternId}
              onSelect={() => updateDesign(() => v.design)}
              label={v.name}
            >
              <ThemeThumb design={v.design} />
            </OptionTile>
          ))}
        </TileGrid>
      </PanelCard>
    </div>
  );
}

// ---------------------------------------------------------------- Layouts
const LayoutThumb = memo(function LayoutThumb({ design, profile, src }: { design: BiodataDesign; profile: BiodataProfile; src: string | null }) {
  return (
    <Scaled scale={0.17}>
      <BiodataDocument design={design} profile={profile} photoSrc={src} page={0} />
    </Scaled>
  );
});

function LayoutsPanel({ design }: { design: BiodataDesign }) {
  const profile = useProfile();
  const src = usePhotoSrc(profile.photoId);
  const shown = isProfileEmpty(profile.values) ? { ...profile, values: PLACEHOLDER_PROFILE } : profile;
  return (
    <PanelCard title="Layouts" badge={`${LAYOUTS.length} Layouts`}>
      <p className="-mt-2 mb-4 text-sm text-ui-muted">The layout arranges your details. Colours, border and fonts stay as they are.</p>
      <TileGrid label="Layouts" min={140}>
        {LAYOUTS.map((l) => (
          <OptionTile key={l.id} selected={design.layoutId === l.id} onSelect={() => updateDesign((d) => ({ ...d, layoutId: l.id }))} label={l.name} sublabel={l.pages === 2 ? "2 pages" : l.bestFor}>
            <LayoutThumb design={{ ...design, layoutId: l.id }} profile={shown} src={src} />
          </OptionTile>
        ))}
      </TileGrid>
    </PanelCard>
  );
}

// ---------------------------------------------------------------- Borders
function BorderThumb({ design, styleId }: { design: BiodataDesign; styleId: string }) {
  return (
    <Vars design={design}>
      <Scaled scale={0.14}>
        <div className="bd-page" style={{ background: "var(--bd-pageBg)" }}>
          <BorderArt styleId={styleId} width={Math.max(design.border.width, 2) * 1.6} opacity={1} inset={22} />
        </div>
      </Scaled>
    </Vars>
  );
}

function BordersPanel({ design }: { design: BiodataDesign }) {
  const groups = [
    { id: "simple", name: "Simple" },
    { id: "ornamental", name: "Ornamental" },
    { id: "heritage", name: "Heritage" },
  ] as const;
  return (
    <div className="flex flex-col gap-4">
      <PanelCard title="Borders & Frames" badge={`${BORDERS.length} Styles`}>
        <div className="flex flex-col gap-5">
          {groups.map((g) => (
            <div key={g.id}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-ui-muted">{g.name}</h3>
              <TileGrid label={`${g.name} borders`} min={104}>
                {BORDERS.filter((b) => b.group === g.id).map((b) => (
                  <OptionTile
                    key={b.id}
                    selected={design.border.styleId === b.id}
                    onSelect={() => updateDesign((d) => ({ ...d, border: { ...d.border, styleId: b.id, width: b.defaultWidth || d.border.width } }))}
                    label={b.name}
                  >
                    <BorderThumb design={design} styleId={b.id} />
                  </OptionTile>
                ))}
              </TileGrid>
            </div>
          ))}
        </div>
      </PanelCard>
      <PanelCard title="Fine-tune border">
        <div className="grid gap-5 sm:grid-cols-3">
          <Slider label="Thickness" value={design.border.width} min={0.5} max={6} step={0.5} format={(v) => `${v}px`} onChange={(width) => updateDesign((d) => ({ ...d, border: { ...d.border, width } }), "border-width")} />
          <Slider label="Opacity" value={design.border.opacity} min={0.2} max={1} step={0.05} format={(v) => `${Math.round(v * 100)}%`} onChange={(opacity) => updateDesign((d) => ({ ...d, border: { ...d.border, opacity } }), "border-opacity")} />
          <Slider label="Distance from edge" value={design.border.inset} min={6} max={40} step={1} format={(v) => `${v}px`} onChange={(inset) => updateDesign((d) => ({ ...d, border: { ...d.border, inset } }), "border-inset")} />
        </div>
        <ColorRow design={design} roles={["border", "ornament"]} />
      </PanelCard>
    </div>
  );
}

// ---------------------------------------------------------------- Backgrounds (surfaces)
function BackgroundsPanel({ design }: { design: BiodataDesign }) {
  return (
    <PanelCard title="Backgrounds" badge={`${SURFACES.length} Page finishes`}>
      <p className="-mt-2 mb-4 text-sm text-ui-muted">The paper finish under everything. Pair it with a pattern for more texture.</p>
      <TileGrid label="Backgrounds" min={110}>
        {SURFACES.map((s) => (
          <OptionTile key={s.id} selected={design.surfaceId === s.id} onSelect={() => updateDesign((d) => ({ ...d, surfaceId: s.id }))} label={s.name}>
            <Vars design={design} className="h-24 w-full">
              <div className="h-full w-full" style={{ background: s.css }} />
            </Vars>
          </OptionTile>
        ))}
      </TileGrid>
      <div className="mt-5">
        <ColorRow design={design} roles={["pageBg", "cardBg"]} />
      </div>
    </PanelCard>
  );
}

// ---------------------------------------------------------------- Patterns
function PatternsPanel({ design }: { design: BiodataDesign }) {
  const color = design.colors.ornament;
  return (
    <div className="flex flex-col gap-4">
      <PanelCard title="Patterns" badge={`${PATTERNS.length - 1} Patterns`}>
        <TileGrid label="Patterns" min={96}>
          {PATTERNS.map((p) => (
            <OptionTile
              key={p.id}
              selected={design.backgroundPattern.patternId === p.id}
              onSelect={() =>
                updateDesign((d) => ({
                  ...d,
                  backgroundPattern: { ...d.backgroundPattern, patternId: p.id, opacity: p.id === "none" ? d.backgroundPattern.opacity : d.backgroundPattern.opacity || 0.08 },
                }))
              }
              label={p.name}
            >
              <div
                className="h-20 w-full"
                style={{ background: design.colors.pageBg, backgroundImage: patternImage(p.id, color), backgroundSize: `${p.tile * 0.7}px ${p.tile * 0.7}px` }}
              />
            </OptionTile>
          ))}
        </TileGrid>
      </PanelCard>
      <PanelCard title="Fine-tune pattern">
        <div className="grid gap-5 sm:grid-cols-2">
          <Slider label="Visibility" value={design.backgroundPattern.opacity} min={0} max={0.4} step={0.01} format={(v) => `${Math.round(v * 100)}%`} onChange={(opacity) => updateDesign((d) => ({ ...d, backgroundPattern: { ...d.backgroundPattern, opacity } }), "pattern-opacity")} />
          <Slider label="Scale" value={design.backgroundPattern.scale} min={0.5} max={2.5} step={0.1} format={(v) => `${Math.round(v * 100)}%`} onChange={(scale) => updateDesign((d) => ({ ...d, backgroundPattern: { ...d.backgroundPattern, scale } }), "pattern-scale")} />
        </div>
        <ColorRow design={design} roles={["ornament"]} />
      </PanelCard>
    </div>
  );
}

// ---------------------------------------------------------------- Typography
function TypographyPanel({ design }: { design: BiodataDesign }) {
  const pairs = pairsFor(design.language);
  const hi = design.language === "hi";
  return (
    <div className="flex flex-col gap-4">
      <PanelCard title="Biodata language" badge="English · हिन्दी">
        <Segmented
          label="Labels and headings on your biodata"
          value={design.language}
          options={[
            { id: "en", name: "English" },
            { id: "hi", name: "हिन्दी" },
          ]}
          onChange={(lang) => updateDesign((d) => setLanguage(d, lang as "en" | "hi"))}
        />
        <p className="mt-3 text-sm text-ui-muted">
          You type your details in any language. {hi ? "Only fonts that fully support Devanagari are offered." : "Choosing हिन्दी switches to Devanagari-ready fonts automatically."}
        </p>
      </PanelCard>
      <PanelCard title="Typography" badge={`${pairs.length} Font pairs`}>
        <div role="radiogroup" aria-label="Font pairs" className="grid gap-2 sm:grid-cols-2">
          {pairs.map((p) => {
            const selected = design.typography.pairId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => updateDesign((d) => ({ ...d, typography: { ...d.typography, pairId: p.id } }))}
                className={`rounded-xl p-4 text-left transition ${selected ? "bg-ui-primary-soft/60 ring-2 ring-ui-primary" : "bg-white ring-1 ring-ui-border hover:ring-ui-border-strong"}`}
              >
                <span className="block text-2xl leading-tight text-ui-text" style={{ fontFamily: `var(${FONTS[p.heading].cssVar})` }}>
                  {hi ? "विवाह बायोडाटा" : "Ananya Sharma"}
                </span>
                <span className="mt-1 block text-sm text-ui-muted" style={{ fontFamily: `var(${FONTS[p.body].cssVar})` }}>
                  {hi ? "शिक्षा: एम.टेक · व्यवसाय: इंजीनियर" : "Education: M.Tech · Profession: Engineer"}
                </span>
                <span className="mt-3 flex items-center justify-between text-xs text-ui-muted">
                  <span>
                    {FONTS[p.heading].name} + {FONTS[p.body].name}
                  </span>
                  <span>{p.mood}</span>
                </span>
              </button>
            );
          })}
        </div>
      </PanelCard>
      <PanelCard title="Text size">
        <div className="grid gap-5 sm:grid-cols-2">
          <Slider label="Headings" value={design.typography.headingScale} min={0.8} max={1.3} step={0.02} format={(v) => `${Math.round(v * 100)}%`} onChange={(headingScale) => updateDesign((d) => ({ ...d, typography: { ...d.typography, headingScale } }), "heading-scale")} />
          <Slider label="Body text" value={design.typography.bodyScale} min={0.8} max={1.25} step={0.02} format={(v) => `${Math.round(v * 100)}%`} onChange={(bodyScale) => updateDesign((d) => ({ ...d, typography: { ...d.typography, bodyScale } }), "body-scale")} />
        </div>
      </PanelCard>
    </div>
  );
}

// ---------------------------------------------------------------- Colours
const ROLE_LABEL: Record<ColorRole, string> = {
  pageBg: "Page background",
  cardBg: "Card background",
  heading: "Headings",
  text: "Primary text",
  secondaryText: "Labels & secondary text",
  accent: "Accent",
  onAccent: "Text on accent",
  border: "Border",
  ornament: "Ornaments",
  sectionHeadingBg: "Section heading background",
  sectionHeadingText: "Section heading text",
};

function ColorRow({ design, roles }: { design: BiodataDesign; roles: ColorRole[] }) {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {roles.map((role) => (
        <label key={role} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2 ring-1 ring-ui-border">
          <input
            type="color"
            value={design.colors[role].toLowerCase()}
            onChange={(e) => updateDesign((d) => setColor(d, role, e.target.value.toUpperCase()), `color-${role}`)}
            className="h-9 w-11 cursor-pointer rounded-md border-0 bg-transparent p-0"
          />
          <span className="min-w-0 flex-1 text-sm">
            <span className="block font-medium text-ui-text">{ROLE_LABEL[role]}</span>
            <span className="block font-mono text-xs uppercase text-ui-muted">{design.colors[role]}</span>
          </span>
        </label>
      ))}
    </div>
  );
}

function ColorsPanel({ design }: { design: BiodataDesign }) {
  const [custom, setCustom] = useState(false);
  const palette = getPalette(design.paletteId);
  const modified = (Object.keys(palette.colors) as ColorRole[]).some((r) => palette.colors[r].toUpperCase() !== design.colors[r].toUpperCase());
  const warnings = designWarnings(design).filter((w) => w.id.startsWith("contrast"));
  return (
    <div className="flex flex-col gap-4">
      <PanelCard title="Color Palettes" badge={`${PALETTES.length} Palettes`}>
        <TileGrid label="Colour palettes" min={120}>
          {PALETTES.map((p) => {
            const c = p.colors;
            return (
              <OptionTile key={p.id} selected={design.paletteId === p.id && !modified} onSelect={() => updateDesign((d) => applyPalette(d, p.id))} label={p.name}>
                <div className="flex h-20 w-full flex-col" style={{ background: c.pageBg }}>
                  <div className="flex flex-1 items-center justify-center gap-1.5 px-2">
                    <span className="truncate text-lg font-semibold" style={{ color: c.heading, fontFamily: "var(--font-playfair)" }}>
                      Aa
                    </span>
                    <span className="h-1 w-8 rounded" style={{ background: c.text, opacity: 0.6 }} />
                  </div>
                  <div className="flex h-5">
                    {[c.accent, c.ornament, c.border, c.sectionHeadingBg, c.cardBg].map((x, k) => (
                      <span key={k} className="flex-1" style={{ background: x }} />
                    ))}
                  </div>
                </div>
              </OptionTile>
            );
          })}
        </TileGrid>
      </PanelCard>
      <PanelCard
        title="Customise colours"
        action={
          <div className="flex gap-2">
            {modified && (
              <Button size="sm" variant="outline" icon="refresh" onClick={() => updateDesign((d) => applyPalette(d, d.paletteId))}>
                Reset to {palette.name}
              </Button>
            )}
            <Button size="sm" variant={custom ? "primary" : "outline"} icon="colors" onClick={() => setCustom(!custom)} aria-expanded={custom}>
              {custom ? "Done" : "Edit each colour"}
            </Button>
          </div>
        }
      >
        <ContrastReport design={design} />
        {warnings.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {warnings.map((w) => (
              <li key={w.id} className="flex flex-wrap items-center gap-2 rounded-xl bg-ui-warn-soft px-3 py-2 text-sm text-ui-warn">
                <Icon name="alert" size={16} />
                <span className="min-w-0 flex-1">{w.message}</span>
                {w.fix && (
                  <Button size="sm" variant="outline" onClick={() => updateDesign(w.fix!.apply)}>
                    {w.fix.label}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
        {custom && <ColorRow design={design} roles={Object.keys(ROLE_LABEL) as ColorRole[]} />}
      </PanelCard>
    </div>
  );
}

function ContrastReport({ design }: { design: BiodataDesign }) {
  const c = design.colors;
  const checks = [
    { label: "Text", ratio: contrastRatio(c.text, c.cardBg), min: 4.5 },
    { label: "Headings", ratio: contrastRatio(c.heading, c.pageBg), min: 3 },
    { label: "On accent", ratio: contrastRatio(c.onAccent, c.accent), min: 4.5 },
  ];
  return (
    <div className="flex flex-wrap gap-2" aria-label="Readability check">
      {checks.map((x) => {
        const ok = x.ratio >= x.min;
        return (
          <span key={x.label} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${ok ? "bg-[#e7f3ea] text-ui-success" : "bg-ui-warn-soft text-ui-warn"}`}>
            <Icon name={ok ? "checkCircle" : "alert"} size={14} />
            {x.label} {x.ratio}:1
          </span>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------- Photo frames
function PhotoPanel({ design }: { design: BiodataDesign }) {
  const profile = useProfile();
  const src = usePhotoSrc(profile.photoId);
  const mono = initials(profile.values.fullName || "Ananya Sharma");
  return (
    <div className="flex flex-col gap-4">
      <PanelCard title="Photo Frames" badge={`${PHOTO_FRAMES.length} Frames`}>
        <TileGrid label="Photo frames" min={100}>
          {PHOTO_FRAMES.map((f) => (
            <OptionTile key={f.id} selected={design.photo.frameId === f.id} onSelect={() => updateDesign((d) => ({ ...d, photo: { ...d.photo, frameId: f.id } }))} label={f.name}>
              <Vars design={design} className="flex h-28 w-full items-center justify-center" style={{ background: design.colors.pageBg }}>
                <div className="bd-page" style={{ width: "auto", height: "auto", background: "transparent", overflow: "visible", display: "flex", justifyContent: "center" }}>
                  <PhotoFrame photo={{ ...design.photo, frameId: f.id, size: "md" }} base={56} src={src} crop={profile.photoCrop} monogram={mono} alt="" />
                </div>
              </Vars>
            </OptionTile>
          ))}
        </TileGrid>
      </PanelCard>
      <PanelCard title="Photo style">
        <div className="flex flex-col gap-5">
          <Segmented
            label="Size"
            value={design.photo.size}
            options={[
              { id: "sm", name: "Small" },
              { id: "md", name: "Medium" },
              { id: "lg", name: "Large" },
            ]}
            onChange={(size) => updateDesign((d) => ({ ...d, photo: { ...d.photo, size: size as BiodataDesign["photo"]["size"] } }))}
          />
          <Slider label="Ring thickness" value={design.photo.ringWidth} min={0} max={8} step={1} format={(v) => (v ? `${v}px` : "None")} onChange={(ringWidth) => updateDesign((d) => ({ ...d, photo: { ...d.photo, ringWidth } }), "ring")} />
          <Toggle label="Soft shadow" checked={design.photo.shadow} onChange={(shadow) => updateDesign((d) => ({ ...d, photo: { ...d.photo, shadow } }))} />
          {!src && <p className="text-sm text-ui-muted">No photo yet — your initials are shown in the frame. Add a photo in Step 1.</p>}
        </div>
      </PanelCard>
    </div>
  );
}

// ---------------------------------------------------------------- Ornaments
function OrnamentsPanel({ design }: { design: BiodataDesign }) {
  return (
    <PanelCard title="Ornaments & Accents">
      <TileGrid label="Title ornament" min={140}>
        {TITLE_ORNAMENTS.map((o) => (
          <OptionTile key={o.id} selected={design.ornaments.title === o.id} onSelect={() => updateDesign((d) => ({ ...d, ornaments: { ...d.ornaments, title: o.id as BiodataDesign["ornaments"]["title"] } }))} label={o.name}>
            <Vars design={design} className="flex h-20 w-full items-center justify-center" style={{ background: design.colors.pageBg }}>
              {o.id === "none" ? <span className="text-xs text-ui-muted">No ornament</span> : <div style={{ transform: "scale(0.55)" }}><TitleOrnament kind={o.id} width={300} /></div>}
            </Vars>
          </OptionTile>
        ))}
      </TileGrid>
      <div className="mt-5">
        <Toggle
          label="Flourish between sections"
          hint="Used when the section divider is set to Floral."
          checked={design.ornaments.dividerFlourish}
          onChange={(dividerFlourish) => updateDesign((d) => ({ ...d, ornaments: { ...d.ornaments, dividerFlourish } }))}
        />
      </div>
    </PanelCard>
  );
}

// ---------------------------------------------------------------- Section styles
const SAMPLE_ROWS = [
  { key: "a", icon: "calendar" as const, label: "Age", value: "28 Years", long: false },
  { key: "b", icon: "ruler" as const, label: "Height", value: "5′4″", long: false },
];

function SectionsPanel({ design }: { design: BiodataDesign }) {
  const set = <K extends keyof SectionStyle>(k: K, v: SectionStyle[K]) => updateDesign((d) => ({ ...d, section: { ...d.section, [k]: v } }));
  return (
    <div className="flex flex-col gap-4">
      <PanelCard title="Section Styles" badge={`${SECTION_PRESETS.length} Presets`}>
        <TileGrid label="Section style presets" min={150}>
          {SECTION_PRESETS.map((p) => {
            const selected = (Object.keys(p.style) as (keyof SectionStyle)[]).every((k) => p.style[k] === design.section[k]);
            return (
              <OptionTile key={p.id} selected={selected} onSelect={() => updateDesign((d) => ({ ...d, section: { ...p.style } }))} label={p.name}>
                <Vars design={design} className="w-full p-3 text-left" style={{ background: design.colors.pageBg }}>
                  <div className="bd-page" style={{ width: "100%", height: "auto", background: "transparent", fontSize: 11 }}>
                    <Section title="Personal" icon="user" rows={SAMPLE_ROWS} style={{ ...p.style, spacing: "compact" }} />
                  </div>
                </Vars>
              </OptionTile>
            );
          })}
        </TileGrid>
      </PanelCard>
      <PanelCard title="Customise sections">
        <div className="flex flex-col gap-5">
          <Segmented label="Section heading" value={design.section.heading} options={SECTION_OPTIONS.heading} onChange={(v) => set("heading", v)} />
          <Segmented label="Divider between sections" value={design.section.divider} options={SECTION_OPTIONS.divider} onChange={(v) => set("divider", v)} />
          <Segmented label="Information layout" value={design.section.infoLayout} options={SECTION_OPTIONS.infoLayout} onChange={(v) => set("infoLayout", v)} />
          <Segmented label="Section background" value={design.section.background} options={SECTION_OPTIONS.background} onChange={(v) => set("background", v)} />
          <Segmented label="Corners" value={design.section.corners} options={SECTION_OPTIONS.corners} onChange={(v) => set("corners", v)} />
          <Segmented label="Spacing" value={design.section.spacing} options={SECTION_OPTIONS.spacing} onChange={(v) => set("spacing", v)} />
        </div>
      </PanelCard>
    </div>
  );
}

// ---------------------------------------------------------------- entry
export function DesignPanel({ tab, design, onTab }: { tab: DesignTab; design: BiodataDesign; onTab: (t: DesignTab) => void }) {
  switch (tab) {
    case "themes":
      return <ThemesPanel design={design} onShowAll={onTab} />;
    case "layouts":
      return <LayoutsPanel design={design} />;
    case "borders":
      return <BordersPanel design={design} />;
    case "backgrounds":
      return <BackgroundsPanel design={design} />;
    case "patterns":
      return <PatternsPanel design={design} />;
    case "typography":
      return <TypographyPanel design={design} />;
    case "colors":
      return <ColorsPanel design={design} />;
    case "photo":
      return <PhotoPanel design={design} />;
    case "ornaments":
      return <OrnamentsPanel design={design} />;
    case "sections":
      return <SectionsPanel design={design} />;
  }
}

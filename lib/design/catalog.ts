import type { CatalogItem, LayoutId, SectionStyle } from "./types.ts";

// ---------------------------------------------------------------- Layouts
export interface LayoutDef extends CatalogItem {
  id: LayoutId;
  pages: 1 | 2;
  bestFor: string;
}

export const LAYOUTS: LayoutDef[] = [
  { id: "L01", name: "Classic Centered", pages: 1, bestFor: "Timeless, traditional", description: "Photo and name at the top, details below." },
  { id: "L02", name: "Two Column", pages: 1, bestFor: "Lots of details", description: "Photo and personal profile left, details right." },
  { id: "L03", name: "Sidebar Profile", pages: 1, bestFor: "Modern & bold", description: "Coloured sidebar with the main information on the right." },
  { id: "L04", name: "Portrait Focus", pages: 1, bestFor: "A great photo", description: "Large central portrait, structured details below." },
  { id: "L05", name: "Royal Arch", pages: 1, bestFor: "Royal & festive", description: "Portrait inside an ornamental arch with a profile card." },
  { id: "L06", name: "Floral Frame", pages: 1, bestFor: "Soft & romantic", description: "Portrait framed by floral artwork." },
  { id: "L07", name: "Editorial Magazine", pages: 1, bestFor: "Contemporary", description: "Strong typography, asymmetric composition." },
  { id: "L08", name: "Detailed Multi-page", pages: 2, bestFor: "Complete profile", description: "Page 1 profile and career, page 2 family and preferences." },
];

export const LAYOUT_BY_ID = new Map(LAYOUTS.map((x) => [x.id, x]));

// ---------------------------------------------------------------- Borders
export type BorderKind =
  | "none" | "single" | "double" | "rounded" | "dashed" | "dotted" | "floral-corners" | "botanical-vine"
  | "lotus-corners" | "paisley" | "mandala" | "mughal-arch" | "temple" | "peacock" | "scalloped"
  | "filigree" | "beaded" | "geometric" | "brackets";

export interface BorderDef extends CatalogItem {
  id: BorderKind;
  group: "simple" | "ornamental" | "heritage";
  defaultWidth: number;
}

export const BORDERS: BorderDef[] = [
  { id: "none", name: "No Border", group: "simple", defaultWidth: 0 },
  { id: "single", name: "Single Line", group: "simple", defaultWidth: 2 },
  { id: "double", name: "Double Gold", group: "simple", defaultWidth: 2 },
  { id: "rounded", name: "Rounded Frame", group: "simple", defaultWidth: 2 },
  { id: "dashed", name: "Dashed Gold", group: "simple", defaultWidth: 2 },
  { id: "dotted", name: "Dotted", group: "simple", defaultWidth: 3 },
  { id: "brackets", name: "Corner Brackets", group: "simple", defaultWidth: 2 },
  { id: "floral-corners", name: "Floral Corners", group: "ornamental", defaultWidth: 2 },
  { id: "botanical-vine", name: "Botanical Vine", group: "ornamental", defaultWidth: 2 },
  { id: "lotus-corners", name: "Lotus Corners", group: "ornamental", defaultWidth: 2 },
  { id: "peacock", name: "Peacock Feather", group: "ornamental", defaultWidth: 2 },
  { id: "filigree", name: "Ornamental Filigree", group: "ornamental", defaultWidth: 2 },
  { id: "scalloped", name: "Scalloped", group: "ornamental", defaultWidth: 2 },
  { id: "beaded", name: "Beaded Frame", group: "ornamental", defaultWidth: 2 },
  { id: "paisley", name: "Paisley Frame", group: "heritage", defaultWidth: 2 },
  { id: "mandala", name: "Mandala Border", group: "heritage", defaultWidth: 2 },
  { id: "mughal-arch", name: "Mughal Arch", group: "heritage", defaultWidth: 2 },
  { id: "temple", name: "Temple Frame", group: "heritage", defaultWidth: 2 },
  { id: "geometric", name: "Geometric Heritage", group: "heritage", defaultWidth: 2 },
];

export const BORDER_BY_ID = new Map(BORDERS.map((x) => [x.id, x]));

// ---------------------------------------------------------------- Page surfaces
export interface SurfaceDef extends CatalogItem {
  /** CSS background layered under the pattern; uses var(--bd-*) palette roles */
  css: string;
}

export const SURFACES: SurfaceDef[] = [
  { id: "plain", name: "Plain", css: "var(--bd-pageBg)" },
  {
    id: "ivory-texture",
    name: "Ivory Texture",
    css: "radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--bd-cardBg) 85%, white) 0%, var(--bd-pageBg) 70%)",
  },
  {
    id: "lotus-wash",
    name: "Lotus Wash",
    css: "radial-gradient(60% 40% at 0% 100%, color-mix(in srgb, var(--bd-accent) 14%, transparent), transparent 70%), radial-gradient(60% 40% at 100% 0%, color-mix(in srgb, var(--bd-accent) 12%, transparent), transparent 70%), var(--bd-pageBg)",
  },
  {
    id: "watercolor",
    name: "Watercolor Floral",
    css: "radial-gradient(35% 25% at 12% 12%, color-mix(in srgb, var(--bd-ornament) 22%, transparent), transparent 70%), radial-gradient(30% 22% at 90% 88%, color-mix(in srgb, var(--bd-accent) 18%, transparent), transparent 70%), radial-gradient(28% 20% at 88% 10%, color-mix(in srgb, var(--bd-border) 20%, transparent), transparent 70%), var(--bd-pageBg)",
  },
  {
    id: "parchment",
    name: "Parchment",
    css: "radial-gradient(140% 100% at 50% 50%, transparent 55%, color-mix(in srgb, var(--bd-ornament) 22%, transparent) 100%), var(--bd-pageBg)",
  },
  {
    id: "sky-bloom",
    name: "Sky Bloom",
    css: "linear-gradient(180deg, color-mix(in srgb, var(--bd-accent) 10%, var(--bd-pageBg)) 0%, var(--bd-pageBg) 45%, color-mix(in srgb, var(--bd-ornament) 12%, var(--bd-pageBg)) 100%)",
  },
  {
    id: "linen",
    name: "Linen",
    css: "repeating-linear-gradient(0deg, color-mix(in srgb, var(--bd-text) 3%, transparent) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, color-mix(in srgb, var(--bd-text) 3%, transparent) 0 1px, transparent 1px 4px), var(--bd-pageBg)",
  },
  {
    id: "gilded-edge",
    name: "Gilded Edge",
    css: "radial-gradient(130% 95% at 50% 50%, var(--bd-pageBg) 62%, color-mix(in srgb, var(--bd-border) 30%, var(--bd-pageBg)) 100%)",
  },
];

export const SURFACE_BY_ID = new Map(SURFACES.map((x) => [x.id, x]));

// ---------------------------------------------------------------- Photo frames
export type PhotoFrameId =
  | "circle" | "oval" | "rectangle" | "rounded" | "arch" | "ornamental" | "floral" | "scalloped" | "polaroid";

export const PHOTO_FRAMES: (CatalogItem & { id: PhotoFrameId })[] = [
  { id: "arch", name: "Arch" },
  { id: "circle", name: "Circle" },
  { id: "oval", name: "Oval" },
  { id: "rounded", name: "Rounded" },
  { id: "rectangle", name: "Rectangle" },
  { id: "ornamental", name: "Ornamental" },
  { id: "floral", name: "Floral" },
  { id: "scalloped", name: "Scalloped" },
  { id: "polaroid", name: "Polaroid" },
];

export const PHOTO_FRAME_IDS = new Set<string>(PHOTO_FRAMES.map((x) => x.id));

// ---------------------------------------------------------------- Section style presets
export const SECTION_PRESETS: (CatalogItem & { style: SectionStyle })[] = [
  { id: "ornate", name: "Ornate Traditional", style: { heading: "ornamental", divider: "floral", infoLayout: "label-value", background: "transparent", corners: "ornamental", spacing: "normal" } },
  { id: "strip", name: "Royal Strip", style: { heading: "strip", divider: "none", infoLayout: "label-value", background: "card", corners: "rounded", spacing: "normal" } },
  { id: "underline", name: "Classic Underline", style: { heading: "underline", divider: "solid", infoLayout: "label-value", background: "transparent", corners: "square", spacing: "normal" } },
  { id: "cards", name: "Soft Cards", style: { heading: "plain", divider: "none", infoLayout: "two-column", background: "tint", corners: "rounded", spacing: "normal" } },
  { id: "minimal", name: "Minimal", style: { heading: "plain", divider: "dotted", infoLayout: "two-column", background: "transparent", corners: "square", spacing: "compact" } },
  { id: "iconic", name: "Icon Rows", style: { heading: "underline", divider: "double", infoLayout: "icon-value", background: "card", corners: "rounded", spacing: "normal" } },
];

export const SECTION_OPTIONS = {
  heading: [
    { id: "plain", name: "Plain" },
    { id: "underline", name: "Underline" },
    { id: "strip", name: "Coloured strip" },
    { id: "ornamental", name: "Ornamental" },
  ],
  divider: [
    { id: "none", name: "None" },
    { id: "solid", name: "Solid" },
    { id: "double", name: "Double" },
    { id: "dotted", name: "Dotted" },
    { id: "floral", name: "Floral" },
  ],
  infoLayout: [
    { id: "label-value", name: "Label : Value" },
    { id: "two-column", name: "Two columns" },
    { id: "icon-value", name: "Icon + value" },
  ],
  background: [
    { id: "transparent", name: "Transparent" },
    { id: "card", name: "Card" },
    { id: "tint", name: "Accent tint" },
  ],
  corners: [
    { id: "square", name: "Square" },
    { id: "rounded", name: "Rounded" },
    { id: "ornamental", name: "Ornamental" },
  ],
  spacing: [
    { id: "compact", name: "Compact" },
    { id: "normal", name: "Normal" },
    { id: "spacious", name: "Spacious" },
  ],
} as const satisfies Record<keyof SectionStyle, readonly CatalogItem[]>;

export const TITLE_ORNAMENTS: CatalogItem[] = [
  { id: "none", name: "None" },
  { id: "flourish", name: "Flourish" },
  { id: "lotus", name: "Lotus" },
  { id: "toran", name: "Toran & Bells" },
  { id: "mandala", name: "Mandala" },
];

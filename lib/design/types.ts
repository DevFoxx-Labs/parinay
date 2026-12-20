/** Modular design engine — every dimension is independent. */

export type LayoutId = "L01" | "L02" | "L03" | "L04" | "L05" | "L06" | "L07" | "L08";
export type BiodataLanguage = "en" | "hi";
export type PhotoSize = "sm" | "md" | "lg";

export interface ColorRoles {
  pageBg: string;
  cardBg: string;
  heading: string;
  text: string;
  secondaryText: string;
  accent: string;
  /** text drawn on top of `accent` (sidebar, profile card) */
  onAccent: string;
  border: string;
  ornament: string;
  sectionHeadingBg: string;
  /** text drawn on top of `sectionHeadingBg` */
  sectionHeadingText: string;
}

export type ColorRole = keyof ColorRoles;

export type SectionHeadingStyle = "plain" | "underline" | "strip" | "ornamental";
export type SectionDivider = "none" | "solid" | "double" | "dotted" | "floral";
export type InfoLayout = "label-value" | "two-column" | "icon-value";
export type SectionBackground = "transparent" | "card" | "tint";
export type SectionCorners = "square" | "rounded" | "ornamental";
export type SectionSpacing = "compact" | "normal" | "spacious";
export type TitleOrnament = "none" | "flourish" | "lotus" | "toran" | "mandala";

export interface SectionStyle {
  heading: SectionHeadingStyle;
  divider: SectionDivider;
  infoLayout: InfoLayout;
  background: SectionBackground;
  corners: SectionCorners;
  spacing: SectionSpacing;
}

export interface BiodataDesign {
  themeId: string;
  layoutId: LayoutId;
  language: BiodataLanguage;
  typography: { pairId: string; headingScale: number; bodyScale: number };
  paletteId: string;
  colors: ColorRoles;
  border: { styleId: string; width: number; opacity: number; inset: number };
  backgroundPattern: { patternId: string; opacity: number; scale: number };
  surfaceId: string;
  photo: { frameId: string; size: PhotoSize; ringWidth: number; shadow: boolean };
  section: SectionStyle;
  ornaments: { title: TitleOrnament; dividerFlourish: boolean };
}

export type ThemeCollection = "traditional" | "floral" | "modern" | "luxury" | "cultural" | "artistic";

export interface CatalogItem {
  id: string;
  name: string;
  description?: string;
}

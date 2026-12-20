import { BORDER_BY_ID, LAYOUT_BY_ID, SECTION_PRESETS } from "./catalog.ts";
import { contrastRatio, readableOn } from "./contrast.ts";
import { FONTS, fontStack, getFontPair, pairSupports, pairsFor } from "./fonts.ts";
import { getPalette } from "./palettes.ts";
import { patternImage, patternTileSize } from "./patterns.ts";
import { getTheme, type ThemeDef } from "./themes.ts";
import type { BiodataDesign, BiodataLanguage, ColorRole, ColorRoles, SectionStyle } from "./types.ts";

export function sectionPreset(id: string): SectionStyle {
  return { ...(SECTION_PRESETS.find((s) => s.id === id) ?? SECTION_PRESETS[0]).style };
}

export function themeToDesign(theme: ThemeDef, language: BiodataLanguage = "en"): BiodataDesign {
  const design: BiodataDesign = {
    themeId: theme.id,
    layoutId: theme.layout,
    language,
    typography: { pairId: theme.fontPair, headingScale: 1, bodyScale: 1 },
    paletteId: theme.palette,
    colors: { ...getPalette(theme.palette).colors },
    border: { styleId: theme.border, width: BORDER_BY_ID.get(theme.border)?.defaultWidth ?? 2, opacity: 1, inset: 18 },
    backgroundPattern: { patternId: theme.pattern, opacity: theme.patternOpacity, scale: theme.patternScale },
    surfaceId: theme.surface,
    photo: { frameId: theme.photoFrame, size: "md", ringWidth: 3, shadow: true },
    section: sectionPreset(theme.sectionPreset),
    ornaments: { title: theme.title, dividerFlourish: true },
  };
  return enforceLanguage(design);
}

export const DEFAULT_DESIGN: BiodataDesign = themeToDesign(getTheme("royal-burgundy"));

/** Apply a theme: replaces every design dimension but keeps the biodata language. */
export function applyTheme(current: BiodataDesign, themeId: string): BiodataDesign {
  return themeToDesign(getTheme(themeId), current.language);
}

export function applyPalette(current: BiodataDesign, paletteId: string): BiodataDesign {
  return { ...current, paletteId, colors: { ...getPalette(paletteId).colors } };
}

export function setColor(current: BiodataDesign, role: ColorRole, value: string): BiodataDesign {
  return { ...current, colors: { ...current.colors, [role]: value } };
}

/** Never use a font that does not support the biodata language. */
export function enforceLanguage(design: BiodataDesign): BiodataDesign {
  const pair = getFontPair(design.typography.pairId);
  if (pairSupports(pair, design.language)) return design;
  const replacement = pairsFor(design.language)[0];
  return { ...design, typography: { ...design.typography, pairId: replacement.id } };
}

export function setLanguage(design: BiodataDesign, language: BiodataLanguage): BiodataDesign {
  return enforceLanguage({ ...design, language });
}

/** One-click variations of the current look (PRD D-11). */
export function variationsFor(design: BiodataDesign): { id: string; name: string; design: BiodataDesign }[] {
  const v = (name: string, border: string, pattern: string, opacity: number) => ({
    id: `${border}-${pattern}`,
    name,
    design: {
      ...design,
      border: { ...design.border, styleId: border, width: BORDER_BY_ID.get(border as never)?.defaultWidth ?? 2 },
      backgroundPattern: { ...design.backgroundPattern, patternId: pattern, opacity },
    },
  });
  return [
    v("Floral", "floral-corners", "floral", 0.06),
    v("Mandala", "mandala", "mandala", 0.06),
    v("Double Gold", "double", "damask", 0.05),
    v("Minimal", "brackets", "none", 0),
  ];
}

/** CSS custom properties consumed by the biodata renderer. */
export function resolveCssVars(design: BiodataDesign): Record<string, string> {
  const pair = getFontPair(design.typography.pairId);
  const vars: Record<string, string> = {};
  for (const [role, value] of Object.entries(design.colors)) vars[`--bd-${role}`] = value;
  vars["--bd-font-heading"] = fontStack(pair.heading);
  vars["--bd-font-body"] = fontStack(pair.body);
  vars["--bd-font-script"] =
    design.language === "hi" ? fontStack(pair.heading) : `${fontStack("greatVibes")}`;
  vars["--bd-heading-scale"] = String(design.typography.headingScale);
  vars["--bd-body-scale"] = String(design.typography.bodyScale);
  vars["--bd-pattern-image"] = patternImage(design.backgroundPattern.patternId, design.colors.ornament);
  vars["--bd-pattern-size"] = `${patternTileSize(design.backgroundPattern.patternId, design.backgroundPattern.scale)}px`;
  vars["--bd-pattern-opacity"] = String(design.backgroundPattern.opacity);
  return vars;
}

export function headingFontName(design: BiodataDesign): string {
  return FONTS[getFontPair(design.typography.pairId).heading].name;
}

// ---------------------------------------------------------------- Warnings (guard rails, not walls)
export interface DesignWarning {
  id: string;
  level: "warn" | "tip";
  message: string;
  fix?: { label: string; apply: (d: BiodataDesign) => BiodataDesign };
}

const CONTRAST_PAIRS: { fg: ColorRole; bg: ColorRole; label: string; min: number }[] = [
  { fg: "text", bg: "cardBg", label: "Body text", min: 4.5 },
  { fg: "text", bg: "pageBg", label: "Body text on page", min: 4.5 },
  { fg: "secondaryText", bg: "cardBg", label: "Labels", min: 3 },
  { fg: "heading", bg: "pageBg", label: "Headings", min: 3 },
  { fg: "onAccent", bg: "accent", label: "Text on accent", min: 4.5 },
  { fg: "sectionHeadingText", bg: "sectionHeadingBg", label: "Section headings", min: 3 },
];

export function designWarnings(design: BiodataDesign): DesignWarning[] {
  const out: DesignWarning[] = [];
  const c: ColorRoles = design.colors;
  for (const pair of CONTRAST_PAIRS) {
    const ratio = contrastRatio(c[pair.fg], c[pair.bg]);
    if (ratio < pair.min) {
      out.push({
        id: `contrast-${pair.fg}-${pair.bg}`,
        level: "warn",
        message: `${pair.label} may be hard to read (contrast ${ratio}:1, needs ${pair.min}:1) — especially when printed or forwarded on WhatsApp.`,
        fix: { label: "Fix colour", apply: (d) => setColor(d, pair.fg, readableOn(d.colors[pair.bg])) },
      });
    }
  }
  if (design.layoutId === "L05" && !["arch", "ornamental"].includes(design.photo.frameId)) {
    out.push({
      id: "arch-frame",
      level: "tip",
      message: "The Royal Arch layout looks best with an arch-shaped photo frame.",
      fix: { label: "Use arch frame", apply: (d) => ({ ...d, photo: { ...d.photo, frameId: "arch" } }) },
    });
  }
  if (design.backgroundPattern.opacity > 0.25) {
    out.push({
      id: "pattern-strong",
      level: "tip",
      message: "A strong background pattern can make text harder to read.",
      fix: { label: "Soften pattern", apply: (d) => ({ ...d, backgroundPattern: { ...d.backgroundPattern, opacity: 0.08 } }) },
    });
  }
  return out;
}

export function pageCount(design: BiodataDesign): number {
  return LAYOUT_BY_ID.get(design.layoutId)?.pages ?? 1;
}

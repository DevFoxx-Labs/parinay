import { BORDER_BY_ID, LAYOUT_BY_ID, PHOTO_FRAME_IDS, SECTION_OPTIONS, SURFACE_BY_ID, TITLE_ORNAMENTS } from "./catalog.ts";
import { DEFAULT_DESIGN, enforceLanguage } from "./compose.ts";
import { HEX_COLOR } from "./contrast.ts";
import { FONT_PAIR_BY_ID } from "./fonts.ts";
import { PALETTE_BY_ID } from "./palettes.ts";
import { PATTERN_BY_ID } from "./patterns.ts";
import { THEME_BY_ID } from "./themes.ts";
import type { BiodataDesign, ColorRoles, LayoutId, PhotoSize, SectionStyle, TitleOrnament } from "./types.ts";

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

function oneOf<T extends string>(value: unknown, allowed: { has(v: string): boolean }, fallback: T): T {
  return typeof value === "string" && allowed.has(value) ? (value as T) : fallback;
}

function num(value: unknown, min: number, max: number, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}

const ids = (list: readonly { id: string }[]) => new Set(list.map((x) => x.id));

/**
 * Turn untrusted input (share link, old localStorage) into a valid design.
 * Every id must exist in a catalogue, every number is clamped, every colour must be #rrggbb.
 */
export function sanitizeDesign(input: unknown): BiodataDesign {
  const d = DEFAULT_DESIGN;
  if (!isObj(input)) return d;

  const typo = isObj(input.typography) ? input.typography : {};
  const border = isObj(input.border) ? input.border : {};
  const pattern = isObj(input.backgroundPattern) ? input.backgroundPattern : {};
  const photo = isObj(input.photo) ? input.photo : {};
  const section = isObj(input.section) ? input.section : {};
  const ornaments = isObj(input.ornaments) ? input.ornaments : {};
  const colorsIn = isObj(input.colors) ? input.colors : {};

  const colors = {} as ColorRoles;
  for (const role of Object.keys(d.colors) as (keyof ColorRoles)[]) {
    const v = colorsIn[role];
    colors[role] = typeof v === "string" && HEX_COLOR.test(v) ? v.toUpperCase() : d.colors[role];
  }

  const sec = {} as SectionStyle;
  for (const key of Object.keys(SECTION_OPTIONS) as (keyof SectionStyle)[]) {
    (sec as unknown as Record<string, string>)[key] = oneOf(section[key], ids(SECTION_OPTIONS[key]), d.section[key]);
  }

  const design: BiodataDesign = {
    themeId: oneOf(input.themeId, THEME_BY_ID, d.themeId),
    layoutId: oneOf<LayoutId>(input.layoutId, LAYOUT_BY_ID, d.layoutId),
    language: input.language === "hi" ? "hi" : "en",
    typography: {
      pairId: oneOf(typo.pairId, FONT_PAIR_BY_ID, d.typography.pairId),
      headingScale: num(typo.headingScale, 0.8, 1.3, 1),
      bodyScale: num(typo.bodyScale, 0.8, 1.25, 1),
    },
    paletteId: oneOf(input.paletteId, PALETTE_BY_ID, d.paletteId),
    colors,
    border: {
      styleId: oneOf(border.styleId, BORDER_BY_ID, d.border.styleId),
      width: num(border.width, 0, 8, d.border.width),
      opacity: num(border.opacity, 0.2, 1, 1),
      inset: num(border.inset, 6, 40, d.border.inset),
    },
    backgroundPattern: {
      patternId: oneOf(pattern.patternId, PATTERN_BY_ID, d.backgroundPattern.patternId),
      opacity: num(pattern.opacity, 0, 0.4, d.backgroundPattern.opacity),
      scale: num(pattern.scale, 0.5, 2.5, 1),
    },
    surfaceId: oneOf(input.surfaceId, SURFACE_BY_ID, d.surfaceId),
    photo: {
      frameId: oneOf(photo.frameId, PHOTO_FRAME_IDS, d.photo.frameId),
      size: oneOf<PhotoSize>(photo.size, new Set(["sm", "md", "lg"]), "md"),
      ringWidth: num(photo.ringWidth, 0, 8, 3),
      shadow: typeof photo.shadow === "boolean" ? photo.shadow : true,
    },
    section: sec,
    ornaments: {
      title: oneOf<TitleOrnament>(ornaments.title, ids(TITLE_ORNAMENTS), d.ornaments.title),
      dividerFlourish: typeof ornaments.dividerFlourish === "boolean" ? ornaments.dividerFlourish : true,
    },
  };
  return enforceLanguage(design);
}

// ---------------------------------------------------------------- Share codec (design only)
export const MAX_SHARE_LENGTH = 4096;

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(code: string): string {
  const b64 = code.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0)));
}

/** Only the design object is ever serialised — never profile data. */
export function encodeDesign(design: BiodataDesign): string {
  return toBase64Url(JSON.stringify(sanitizeDesign(design)));
}

export function decodeDesign(code: string | null | undefined): BiodataDesign | null {
  if (!code || code.length > MAX_SHARE_LENGTH || !/^[A-Za-z0-9_-]+$/.test(code)) return null;
  try {
    return sanitizeDesign(JSON.parse(fromBase64Url(code)));
  } catch {
    return null;
  }
}

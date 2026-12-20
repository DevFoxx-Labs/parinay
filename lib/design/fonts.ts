import type { BiodataLanguage, CatalogItem } from "./types.ts";

/** CSS variable set by next/font in lib/fonts.ts */
type FontVar =
  | "--font-playfair" | "--font-inter" | "--font-cormorant" | "--font-lato" | "--font-cinzel"
  | "--font-baskerville" | "--font-eb-garamond" | "--font-source-sans" | "--font-lora" | "--font-dm-sans"
  | "--font-tiro" | "--font-noto-sans-deva" | "--font-noto-serif-deva" | "--font-hind" | "--font-mukta"
  | "--font-martel" | "--font-rozha" | "--font-great-vibes";

interface FontFace {
  name: string;
  cssVar: FontVar;
  kind: "serif" | "sans" | "script";
  devanagari: boolean;
}

export const FONTS = {
  playfair: { name: "Playfair Display", cssVar: "--font-playfair", kind: "serif", devanagari: false },
  inter: { name: "Inter", cssVar: "--font-inter", kind: "sans", devanagari: false },
  cormorant: { name: "Cormorant Garamond", cssVar: "--font-cormorant", kind: "serif", devanagari: false },
  lato: { name: "Lato", cssVar: "--font-lato", kind: "sans", devanagari: false },
  cinzel: { name: "Cinzel", cssVar: "--font-cinzel", kind: "serif", devanagari: false },
  baskerville: { name: "Libre Baskerville", cssVar: "--font-baskerville", kind: "serif", devanagari: false },
  ebGaramond: { name: "EB Garamond", cssVar: "--font-eb-garamond", kind: "serif", devanagari: false },
  sourceSans: { name: "Source Sans 3", cssVar: "--font-source-sans", kind: "sans", devanagari: false },
  lora: { name: "Lora", cssVar: "--font-lora", kind: "serif", devanagari: false },
  dmSans: { name: "DM Sans", cssVar: "--font-dm-sans", kind: "sans", devanagari: false },
  tiro: { name: "Tiro Devanagari Hindi", cssVar: "--font-tiro", kind: "serif", devanagari: true },
  notoSansDeva: { name: "Noto Sans Devanagari", cssVar: "--font-noto-sans-deva", kind: "sans", devanagari: true },
  notoSerifDeva: { name: "Noto Serif Devanagari", cssVar: "--font-noto-serif-deva", kind: "serif", devanagari: true },
  hind: { name: "Hind", cssVar: "--font-hind", kind: "sans", devanagari: true },
  mukta: { name: "Mukta", cssVar: "--font-mukta", kind: "sans", devanagari: true },
  martel: { name: "Martel", cssVar: "--font-martel", kind: "serif", devanagari: true },
  rozha: { name: "Rozha One", cssVar: "--font-rozha", kind: "serif", devanagari: true },
  greatVibes: { name: "Great Vibes", cssVar: "--font-great-vibes", kind: "script", devanagari: false },
} as const satisfies Record<string, FontFace>;

export type FontKey = keyof typeof FONTS;

export interface FontPair extends CatalogItem {
  heading: FontKey;
  body: FontKey;
  mood: string;
}

export const FONT_PAIRS: FontPair[] = [
  { id: "T01", name: "Royal Serif", heading: "playfair", body: "inter", mood: "Elegant & modern" },
  { id: "T02", name: "Classic Garamond", heading: "cormorant", body: "lato", mood: "Delicate & royal" },
  { id: "T03", name: "Ceremonial", heading: "cinzel", body: "baskerville", mood: "Formal & ceremonial" },
  { id: "T04", name: "Heritage", heading: "ebGaramond", body: "sourceSans", mood: "Vintage & readable" },
  { id: "T05", name: "Editorial", heading: "lora", body: "dmSans", mood: "Warm & contemporary" },
  { id: "T06", name: "Classic Hindi", heading: "tiro", body: "notoSansDeva", mood: "पारंपरिक · Traditional" },
  { id: "T07", name: "Editorial Hindi", heading: "notoSerifDeva", body: "hind", mood: "सुरुचिपूर्ण · Editorial" },
  { id: "T08", name: "Playfair + Mukta", heading: "playfair", body: "mukta", mood: "Bilingual body" },
  { id: "T09", name: "Martel Classic", heading: "martel", body: "mukta", mood: "भारतीय · Indian character" },
  { id: "T10", name: "Rozha Display", heading: "rozha", body: "hind", mood: "सजावटी · Decorative headings" },
];

export const FONT_PAIR_BY_ID = new Map(FONT_PAIRS.map((x) => [x.id, x]));

export function getFontPair(id: string): FontPair {
  return FONT_PAIR_BY_ID.get(id) ?? FONT_PAIRS[0];
}

export function pairSupports(pair: FontPair, language: BiodataLanguage): boolean {
  if (language === "en") return true;
  return FONTS[pair.heading].devanagari && FONTS[pair.body].devanagari;
}

export function pairsFor(language: BiodataLanguage): FontPair[] {
  return FONT_PAIRS.filter((p) => pairSupports(p, language));
}

/** Font stack with a Devanagari fallback so mixed-script values never render as tofu. */
export function fontStack(key: FontKey): string {
  const f = FONTS[key];
  const generic = f.kind === "sans" ? "sans-serif" : "serif";
  const devaFallback = f.devanagari ? "" : f.kind === "sans" ? ", var(--font-mukta)" : ", var(--font-tiro)";
  return `var(${f.cssVar})${devaFallback}, ${generic}`;
}

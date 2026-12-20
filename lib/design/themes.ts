import type { BorderKind, PhotoFrameId } from "./catalog.ts";
import type { CatalogItem, LayoutId, ThemeCollection, TitleOrnament } from "./types.ts";

export interface ThemeDef extends CatalogItem {
  collection: ThemeCollection;
  palette: string;
  layout: LayoutId;
  border: BorderKind;
  pattern: string;
  patternOpacity: number;
  patternScale: number;
  surface: string;
  fontPair: string;
  photoFrame: PhotoFrameId;
  sectionPreset: string;
  title: TitleOrnament;
}

export const COLLECTIONS: { id: ThemeCollection; name: string }[] = [
  { id: "traditional", name: "Traditional" },
  { id: "floral", name: "Floral" },
  { id: "modern", name: "Modern" },
  { id: "luxury", name: "Luxury" },
  { id: "cultural", name: "Cultural" },
  { id: "artistic", name: "Artistic" },
];

type T = Omit<ThemeDef, "patternOpacity" | "patternScale"> & { patternOpacity?: number; patternScale?: number };
const t = (x: T): ThemeDef => ({ patternOpacity: 0.08, patternScale: 1, ...x });

export const THEMES: ThemeDef[] = [
  // ---- Traditional
  t({ id: "royal-burgundy", name: "Royal Burgundy", collection: "traditional", description: "Maroon, ivory and gold — royal and timeless.", palette: "royal-burgundy", layout: "L05", border: "filigree", pattern: "mandala", patternOpacity: 0.06, surface: "ivory-texture", fontPair: "T01", photoFrame: "arch", sectionPreset: "strip", title: "toran" }),
  t({ id: "mughal-heritage", name: "Mughal Heritage", collection: "traditional", description: "Mughal arches, delicate jaali and gold details.", palette: "ivory-gold", layout: "L05", border: "mughal-arch", pattern: "jaali", patternOpacity: 0.07, surface: "gilded-edge", fontPair: "T02", photoFrame: "arch", sectionPreset: "ornate", title: "flourish" }),
  t({ id: "peacock-royale", name: "Peacock Royale", collection: "traditional", description: "Peacock motifs, teal and antique gold.", palette: "peacock", layout: "L02", border: "peacock", pattern: "paisley", patternOpacity: 0.06, surface: "ivory-texture", fontPair: "T02", photoFrame: "ornamental", sectionPreset: "underline", title: "flourish" }),
  t({ id: "lotus-tradition", name: "Lotus Tradition", collection: "traditional", description: "Lotus motifs in rose-red and gold.", palette: "classic-maroon", layout: "L01", border: "lotus-corners", pattern: "lotus", patternOpacity: 0.07, surface: "lotus-wash", fontPair: "T01", photoFrame: "circle", sectionPreset: "ornate", title: "lotus" }),
  t({ id: "sacred-mandala", name: "Sacred Mandala", collection: "traditional", description: "Mandala patterns and spiritual geometry.", palette: "rajasthani-red", layout: "L04", border: "mandala", pattern: "mandala", patternOpacity: 0.07, patternScale: 1.4, surface: "ivory-texture", fontPair: "T03", photoFrame: "circle", sectionPreset: "strip", title: "mandala" }),
  t({ id: "temple-heritage", name: "Temple Classic", collection: "traditional", description: "Temple arches, pillars and heritage motifs.", palette: "champagne", layout: "L05", border: "temple", pattern: "kolam", patternOpacity: 0.06, surface: "parchment", fontPair: "T03", photoFrame: "arch", sectionPreset: "ornate", title: "toran" }),
  // ---- Floral
  t({ id: "rose-garden", name: "Rose Garden", collection: "floral", description: "Pink roses on a soft cream page.", palette: "rose-romance", layout: "L06", border: "floral-corners", pattern: "floral", patternOpacity: 0.06, surface: "watercolor", fontPair: "T02", photoFrame: "floral", sectionPreset: "cards", title: "flourish" }),
  t({ id: "watercolor-bloom", name: "Watercolor Bloom", collection: "floral", description: "Painted washes and pastel shades.", palette: "blush-pink", layout: "L06", border: "botanical-vine", pattern: "none", surface: "watercolor", fontPair: "T05", photoFrame: "oval", sectionPreset: "cards", title: "flourish" }),
  t({ id: "jasmine-elegance", name: "Jasmine Elegance", collection: "floral", description: "White flowers, soft green and ivory.", palette: "sage-garden", layout: "L01", border: "floral-corners", pattern: "floral", patternOpacity: 0.05, surface: "ivory-texture", fontPair: "T02", photoFrame: "circle", sectionPreset: "underline", title: "flourish" }),
  t({ id: "botanical-garden", name: "Botanical Garden", collection: "floral", description: "Leaf wreaths and botanical line art.", palette: "sage-garden", layout: "L02", border: "botanical-vine", pattern: "botanical", patternOpacity: 0.06, surface: "plain", fontPair: "T05", photoFrame: "rounded", sectionPreset: "minimal", title: "none" }),
  t({ id: "lavender-romance", name: "Lavender Romance", collection: "floral", description: "Lavender, lilac and delicate floral edges.", palette: "lavender", layout: "L06", border: "scalloped", pattern: "floral", patternOpacity: 0.05, surface: "sky-bloom", fontPair: "T02", photoFrame: "scalloped", sectionPreset: "cards", title: "flourish" }),
  t({ id: "peach-blossom", name: "Peach Blossom", collection: "floral", description: "Warm peach with a beaded frame.", palette: "peach-blossom", layout: "L04", border: "beaded", pattern: "dots", patternOpacity: 0.07, surface: "lotus-wash", fontPair: "T05", photoFrame: "circle", sectionPreset: "cards", title: "lotus" }),
  // ---- Modern
  t({ id: "modern-minimal", name: "Modern Minimal", collection: "modern", description: "Clean white, charcoal and typography.", palette: "minimal-mono", layout: "L07", border: "single", pattern: "none", surface: "plain", fontPair: "T05", photoFrame: "rectangle", sectionPreset: "minimal", title: "none" }),
  t({ id: "beige-editorial", name: "Beige Editorial", collection: "modern", description: "Beige, taupe and a refined serif.", palette: "champagne", layout: "L07", border: "brackets", pattern: "none", surface: "linen", fontPair: "T04", photoFrame: "rectangle", sectionPreset: "underline", title: "none" }),
  t({ id: "black-gold", name: "Black & Gold", collection: "modern", description: "Dark page with premium gold accents.", palette: "black-gold", layout: "L03", border: "double", pattern: "gold-dust", patternOpacity: 0.12, surface: "plain", fontPair: "T03", photoFrame: "circle", sectionPreset: "underline", title: "flourish" }),
  t({ id: "terracotta-modern", name: "Terracotta Modern", collection: "modern", description: "Earthy terracotta and warm white.", palette: "terracotta", layout: "L03", border: "rounded", pattern: "diagonal", patternOpacity: 0.04, surface: "plain", fontPair: "T05", photoFrame: "rounded", sectionPreset: "minimal", title: "none" }),
  t({ id: "navy-prestige", name: "Navy Prestige", collection: "modern", description: "Navy, silver and contemporary type.", palette: "navy-prestige", layout: "L02", border: "double", pattern: "dots", patternOpacity: 0.06, surface: "plain", fontPair: "T01", photoFrame: "rounded", sectionPreset: "strip", title: "none" }),
  // ---- Luxury
  t({ id: "gold-foil-royal", name: "Gold Foil Royal", collection: "luxury", description: "Filigree ornaments and rich gold.", palette: "ivory-gold", layout: "L05", border: "filigree", pattern: "damask", patternOpacity: 0.07, surface: "gilded-edge", fontPair: "T03", photoFrame: "ornamental", sectionPreset: "ornate", title: "toran" }),
  t({ id: "emerald-palace", name: "Emerald Palace", collection: "luxury", description: "Emerald, champagne and gold.", palette: "emerald-royal", layout: "L05", border: "mughal-arch", pattern: "jaali", patternOpacity: 0.06, surface: "ivory-texture", fontPair: "T02", photoFrame: "arch", sectionPreset: "strip", title: "flourish" }),
  t({ id: "champagne-classic", name: "Champagne Classic", collection: "luxury", description: "Ivory, champagne and subtle embellishments.", palette: "champagne", layout: "L01", border: "double", pattern: "damask", patternOpacity: 0.05, surface: "ivory-texture", fontPair: "T02", photoFrame: "oval", sectionPreset: "underline", title: "flourish" }),
  t({ id: "imperial-plum", name: "Imperial Plum", collection: "luxury", description: "Plum, deep purple and antique gold.", palette: "imperial-plum", layout: "L04", border: "filigree", pattern: "paisley", patternOpacity: 0.05, surface: "gilded-edge", fontPair: "T03", photoFrame: "ornamental", sectionPreset: "strip", title: "mandala" }),
  // ---- Cultural (design collections, not assumptions about community)
  t({ id: "rajasthani-rajwada", name: "Rajasthani Rajwada", collection: "cultural", description: "Miniature-art arches and heritage borders.", palette: "rajasthani-red", layout: "L05", border: "mughal-arch", pattern: "paisley", patternOpacity: 0.07, surface: "parchment", fontPair: "T03", photoFrame: "arch", sectionPreset: "ornate", title: "toran" }),
  t({ id: "punjabi-royal", name: "Punjabi Royal", collection: "cultural", description: "Phulkari-inspired geometry, vibrant pinks.", palette: "rose-romance", layout: "L04", border: "geometric", pattern: "floral", patternOpacity: 0.06, surface: "lotus-wash", fontPair: "T01", photoFrame: "circle", sectionPreset: "strip", title: "flourish" }),
  t({ id: "bengali-elegance", name: "Bengali Elegance", collection: "cultural", description: "Red, white and alpana-inspired motifs.", palette: "classic-maroon", layout: "L01", border: "scalloped", pattern: "mandala", patternOpacity: 0.05, surface: "plain", fontPair: "T04", photoFrame: "circle", sectionPreset: "underline", title: "mandala" }),
  t({ id: "south-indian-heritage", name: "South Indian Heritage", collection: "cultural", description: "Temple geometry, kolam motifs and ivory.", palette: "ivory-gold", layout: "L01", border: "temple", pattern: "kolam", patternOpacity: 0.07, surface: "ivory-texture", fontPair: "T03", photoFrame: "arch", sectionPreset: "ornate", title: "lotus" }),
  t({ id: "kashmiri-elegance", name: "Kashmiri Elegance", collection: "cultural", description: "Paisley and refined floral ornament.", palette: "royal-purple", layout: "L02", border: "paisley", pattern: "paisley", patternOpacity: 0.05, surface: "ivory-texture", fontPair: "T02", photoFrame: "oval", sectionPreset: "underline", title: "flourish" }),
  t({ id: "maharashtrian-traditional", name: "Maharashtrian Traditional", collection: "cultural", description: "Woven-inspired motifs and saffron.", palette: "terracotta", layout: "L01", border: "geometric", pattern: "art-deco", patternOpacity: 0.05, surface: "parchment", fontPair: "T04", photoFrame: "circle", sectionPreset: "strip", title: "toran" }),
  // ---- Artistic
  t({ id: "moonlight-serenity", name: "Moonlight Serenity", collection: "artistic", description: "Midnight blue and silver stars.", palette: "moonlight", layout: "L04", border: "beaded", pattern: "starry", patternOpacity: 0.18, surface: "plain", fontPair: "T02", photoFrame: "circle", sectionPreset: "underline", title: "flourish" }),
  t({ id: "vintage-manuscript", name: "Vintage Manuscript", collection: "artistic", description: "Parchment, ink and antique lines.", palette: "vintage-sepia", layout: "L01", border: "double", pattern: "parchment", patternOpacity: 0.2, patternScale: 1.5, surface: "parchment", fontPair: "T04", photoFrame: "polaroid", sectionPreset: "underline", title: "flourish" }),
  t({ id: "earthy-heritage", name: "Earthy Heritage", collection: "artistic", description: "Terracotta, olive and natural textures.", palette: "earthy-brown", layout: "L02", border: "geometric", pattern: "botanical", patternOpacity: 0.05, surface: "linen", fontPair: "T04", photoFrame: "rounded", sectionPreset: "cards", title: "none" }),
  t({ id: "garden-sketch", name: "Garden Sketch", collection: "artistic", description: "Hand-drawn botanical line art.", palette: "sage-garden", layout: "L06", border: "botanical-vine", pattern: "botanical", patternOpacity: 0.07, surface: "plain", fontPair: "T05", photoFrame: "floral", sectionPreset: "minimal", title: "flourish" }),
];

export const THEME_BY_ID = new Map(THEMES.map((x) => [x.id, x]));

export function getTheme(id: string): ThemeDef {
  return THEME_BY_ID.get(id) ?? THEMES[0];
}

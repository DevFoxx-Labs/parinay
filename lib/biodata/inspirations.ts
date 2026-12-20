import { applyPalette, setLanguage, themeToDesign } from "../design/compose.ts";
import { getTheme } from "../design/themes.ts";
import type { BiodataDesign } from "../design/types.ts";
import { SAMPLE_BRIDE, SAMPLE_GROOM, SAMPLE_HINDI } from "./samples.ts";
import { DEFAULT_CROP, type BiodataProfile } from "./schema.ts";

/** Fixed date so sample ages are stable in server-rendered galleries. */
export const SAMPLE_TODAY = new Date(Date.UTC(2026, 11, 1));

export interface Inspiration {
  id: string;
  title: string;
  note: string;
  design: BiodataDesign;
  profile: BiodataProfile;
}

const prof = (values: BiodataProfile["values"]): BiodataProfile => ({ values, photoId: null, photoCrop: DEFAULT_CROP });

const t = (themeId: string, tweak?: (d: BiodataDesign) => BiodataDesign) => {
  const d = themeToDesign(getTheme(themeId));
  return tweak ? tweak(d) : d;
};

export const INSPIRATIONS: Inspiration[] = [
  { id: "royal-arch", title: "Royal Burgundy · Royal Arch", note: "Toran bells, arch portrait and a profile card.", design: t("royal-burgundy"), profile: prof(SAMPLE_BRIDE) },
  { id: "emerald", title: "Emerald Palace", note: "Mughal arch border with jaali pattern.", design: t("emerald-palace"), profile: prof(SAMPLE_GROOM) },
  { id: "hindi-classic", title: "हिन्दी · Lotus Tradition", note: "Devanagari typography with lotus corners.", design: setLanguage(t("lotus-tradition"), "hi"), profile: prof(SAMPLE_HINDI) },
  { id: "rose", title: "Rose Garden · Floral Frame", note: "Soft florals and card sections.", design: t("rose-garden"), profile: prof(SAMPLE_BRIDE) },
  { id: "editorial", title: "Beige Editorial", note: "Magazine-style typography, no ornament.", design: t("beige-editorial"), profile: prof(SAMPLE_GROOM) },
  { id: "black-gold", title: "Black & Gold Sidebar", note: "Dark, premium and modern.", design: t("black-gold"), profile: prof(SAMPLE_GROOM) },
  { id: "temple", title: "Temple Classic", note: "Pillars, bells and kolam texture.", design: t("temple-heritage", (d) => applyPalette(d, "rajasthani-red")), profile: prof(SAMPLE_BRIDE) },
  { id: "sage", title: "Botanical Garden", note: "Leafy vines, two-column details.", design: t("botanical-garden"), profile: prof(SAMPLE_BRIDE) },
  { id: "multipage", title: "Detailed Multi-page", note: "Two pages for a complete profile.", design: t("champagne-classic", (d) => ({ ...d, layoutId: "L08" })), profile: prof(SAMPLE_GROOM) },
];

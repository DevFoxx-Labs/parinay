import type { CatalogItem, ColorRoles } from "./types.ts";

export interface Palette extends CatalogItem {
  colors: ColorRoles;
  dark?: boolean;
}

function p(
  id: string,
  name: string,
  c: [string, string, string, string, string, string, string, string, string, string, string],
  dark = false,
): Palette {
  const [pageBg, cardBg, heading, text, secondaryText, accent, onAccent, border, ornament, sectionHeadingBg, sectionHeadingText] = c;
  return {
    id,
    name,
    dark,
    colors: { pageBg, cardBg, heading, text, secondaryText, accent, onAccent, border, ornament, sectionHeadingBg, sectionHeadingText },
  };
}

//            pageBg     cardBg     heading    text       secondary  accent     onAccent   border     ornament   sectionBg  sectionText
export const PALETTES: Palette[] = [
  p("royal-burgundy", "Royal Burgundy", ["#FBF4E6", "#FFFCF5", "#7A1730", "#33231D", "#6B5647", "#7E1A35", "#FFF4DE", "#C59A3E", "#C08F2E", "#7E1A35", "#FFF4DE"]),
  p("classic-maroon", "Classic Maroon", ["#FAF2EA", "#FFFFFF", "#6A1020", "#2C201D", "#675249", "#7A0F24", "#FFF2E4", "#B8862D", "#B07E22", "#F3E2CF", "#6A1020"]),
  p("rose-romance", "Rose Romance", ["#FFF5F4", "#FFFFFF", "#9C2F52", "#3A272D", "#735A62", "#B5426A", "#FFF5F8", "#E3A6B8", "#D07D97", "#FBE1E8", "#8A2547"]),
  p("blush-pink", "Blush Pink", ["#FDF0EE", "#FFFAF9", "#8E3B4E", "#3B2A2E", "#76606A", "#A84F66", "#FFFFFF", "#E8B7BF", "#D99AA6", "#F6D9DD", "#7A2D40"]),
  p("ivory-gold", "Ivory Gold", ["#FBF8F0", "#FFFFFF", "#6E5418", "#2E2A22", "#6A6252", "#8A6A1F", "#FFFBEF", "#C9A54A", "#BF9A3A", "#F3EAD2", "#5E4712"]),
  p("champagne", "Champagne", ["#F7F0E6", "#FFFCF7", "#6B5540", "#332C25", "#6D6255", "#8C7253", "#FFFFFF", "#D4BC94", "#C7A97A", "#EDE0CC", "#5C4733"]),
  p("emerald-royal", "Emerald Royal", ["#F4F1E6", "#FFFDF6", "#0D4D3A", "#22302A", "#56645C", "#0F5A43", "#FBF3DC", "#C2A04C", "#B8963F", "#0F5A43", "#FBF3DC"]),
  p("sage-garden", "Sage Garden", ["#F3F5EE", "#FFFFFF", "#3E5A43", "#28302A", "#5C665E", "#52714F", "#FFFFFF", "#AFC2A9", "#8EA889", "#E3EBDD", "#34503A"]),
  p("navy-prestige", "Navy Prestige", ["#F3F5F9", "#FFFFFF", "#142B4F", "#1F2633", "#56607A", "#1B3A6B", "#F2F5FB", "#A9B4C6", "#8F9BB0", "#1B3A6B", "#F2F5FB"]),
  p("black-gold", "Black & Gold", ["#14110D", "#1D1913", "#E2C178", "#F1E9D8", "#BDB09A", "#C9A24B", "#17130D", "#C9A24B", "#C9A24B", "#2A231A", "#E8C987"], true),
  p("lavender", "Lavender", ["#F6F2FA", "#FFFFFF", "#5B3F86", "#2F2838", "#6A6075", "#7A5CA8", "#FFFFFF", "#C8B6E2", "#AE97D3", "#ECE3F6", "#4C3374"]),
  p("peach-blossom", "Peach Blossom", ["#FFF4EC", "#FFFFFF", "#A0472C", "#3A2A24", "#76604F", "#AC512E", "#FFFFFF", "#F0BFA3", "#E59F7E", "#FDE3D3", "#8F3B22"]),
  p("terracotta", "Terracotta", ["#F7EEE6", "#FFFAF5", "#8A3B22", "#33251F", "#6E5A4F", "#A64B2A", "#FFF6EE", "#D2A285", "#C2845E", "#A64B2A", "#FFF6EE"]),
  p("turquoise-heritage", "Turquoise Heritage", ["#EFF7F6", "#FFFFFF", "#0F5B5C", "#1F2E2E", "#516665", "#127577", "#F2FBFA", "#C9A65A", "#B8954A", "#D8EDEA", "#0D4F50"]),
  p("royal-purple", "Royal Purple", ["#F6F1F7", "#FFFDFE", "#4B1D5E", "#2C2230", "#66596B", "#5A2470", "#FBF2FF", "#C5A35C", "#BC9748", "#5A2470", "#FBF2FF"]),
  p("rajasthani-red", "Rajasthani Red", ["#FFF6E8", "#FFFDF7", "#A3171F", "#33201C", "#6E5446", "#B81D24", "#FFF4E0", "#E0A526", "#D9951A", "#B81D24", "#FFF4E0"]),
  p("peacock", "Peacock", ["#F1F5F2", "#FFFFFF", "#0B4766", "#1E2C33", "#536770", "#0E5C7E", "#F1FAFF", "#3E8E6B", "#C49A3C", "#D9EBF1", "#0A3E59"]),
  p("earthy-brown", "Earthy Brown", ["#F5EFE6", "#FFFBF5", "#5A3B22", "#2F261E", "#6A5B4C", "#6E4A2C", "#FFF8EF", "#B89772", "#A27F57", "#E9DCC8", "#4E3219"]),
  p("minimal-mono", "Minimal Mono", ["#FFFFFF", "#FAFAFA", "#161616", "#262626", "#5E5E5E", "#262626", "#FFFFFF", "#CFCFCF", "#A3A3A3", "#F1F1F1", "#161616"]),
  p("vintage-sepia", "Vintage Sepia", ["#F4EAD5", "#F9F2E2", "#5B3A1E", "#3A2B1D", "#6E5B45", "#7A5230", "#FBF4E5", "#A88761", "#94724B", "#E9D9B8", "#4F3219"]),
  p("moonlight", "Moonlight Serenity", ["#101A33", "#16223F", "#DCE4F5", "#E7ECF7", "#A9B5CE", "#9FB3D9", "#0F1830", "#8FA3C8", "#B8C6E3", "#1E2C4F", "#DCE4F5"], true),
  p("imperial-plum", "Imperial Plum", ["#F7F0F3", "#FFFCFD", "#5E1840", "#30222A", "#6A5560", "#6E1D4C", "#FFF3F9", "#C29B57", "#B78E45", "#6E1D4C", "#FFF3F9"]),
];

export const PALETTE_BY_ID = new Map(PALETTES.map((x) => [x.id, x]));

export function getPalette(id: string): Palette {
  return PALETTE_BY_ID.get(id) ?? PALETTES[0];
}

import type { CatalogItem } from "./types.ts";

/**
 * Background pattern tiles as SVG strings. Colour comes from the palette (validated #rrggbb),
 * opacity and scale are applied by the layer, so a tile is drawn once per colour.
 */
export interface PatternDef extends CatalogItem {
  tile: number;
  draw: (c: string) => string;
}

const S = (c: string, w = 1.2) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const paisley = (x: number, y: number, r: number, c: string) =>
  `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-14C10-14 14 0 8 9 3 16-8 16-11 9-14 2-9-4-3-3 2-2 3 3-1 5" ${S(c)}/><path d="M0-10C6-9 9-1 5 5" ${S(c, 0.8)}/><circle cx="-4" cy="6" r="1.4" fill="${c}"/></g>`;

const flower = (x: number, y: number, r: number, c: string) => {
  let petals = "";
  for (let i = 0; i < 5; i++) {
    petals += `<ellipse cx="0" cy="${-r}" rx="${r * 0.55}" ry="${r}" transform="rotate(${i * 72})" ${S(c)}/>`;
  }
  return `<g transform="translate(${x} ${y})">${petals}<circle r="${r * 0.35}" fill="${c}"/></g>`;
};

const lotus = (x: number, y: number, s: number, c: string) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-12C5-6 5 2 0 8-5 2-5-6 0-12Z" ${S(c)}/><path d="M-2 8C-10 6-14-1-13-6-7-5-3 0-2 8Z" ${S(c)}/><path d="M2 8C10 6 14-1 13-6 7-5 3 0 2 8Z" ${S(c)}/><path d="M-12 10H12" ${S(c)}/></g>`;

const star4 = (x: number, y: number, r: number, c: string) =>
  `<path d="M${x} ${y - r}L${x + r * 0.25} ${y - r * 0.25}L${x + r} ${y}L${x + r * 0.25} ${y + r * 0.25}L${x} ${y + r}L${x - r * 0.25} ${y + r * 0.25}L${x - r} ${y}L${x - r * 0.25} ${y - r * 0.25}Z" fill="${c}"/>`;

function mandalaTile(c: string) {
  let g = `<circle cx="40" cy="40" r="22" ${S(c)}/><circle cx="40" cy="40" r="14" ${S(c, 0.9)}/><circle cx="40" cy="40" r="4" fill="${c}"/>`;
  for (let i = 0; i < 12; i++) {
    g += `<path d="M40 18C44 12 44 6 40 2 36 6 36 12 40 18Z" transform="rotate(${i * 30} 40 40)" ${S(c, 0.9)}/>`;
    g += `<circle cx="40" cy="30" r="1.3" fill="${c}" transform="rotate(${i * 30 + 15} 40 40)"/>`;
  }
  return g;
}

function kolamTile(c: string) {
  let g = "";
  for (const [x, y] of [[10, 10], [30, 10], [10, 30], [30, 30]]) g += `<circle cx="${x}" cy="${y}" r="1.6" fill="${c}"/>`;
  g += `<path d="M20 2C28 10 28 10 38 20 28 30 28 30 20 38 12 30 12 30 2 20 12 10 12 10 20 2Z" ${S(c)}/>`;
  g += `<circle cx="20" cy="20" r="6" ${S(c)}/>`;
  return g;
}

export const PATTERNS: PatternDef[] = [
  { id: "none", name: "Plain", tile: 40, draw: () => "" },
  {
    id: "paisley",
    name: "Paisley",
    tile: 80,
    draw: (c) => paisley(20, 22, -20, c) + paisley(60, 62, 160, c) + `<circle cx="60" cy="20" r="1.5" fill="${c}"/><circle cx="20" cy="62" r="1.5" fill="${c}"/>`,
  },
  { id: "mandala", name: "Mandala", tile: 80, draw: mandalaTile },
  {
    id: "floral",
    name: "Floral",
    tile: 70,
    draw: (c) =>
      flower(18, 18, 6, c) + flower(53, 53, 5, c) +
      `<path d="M30 30C36 28 40 32 42 38M50 18C54 14 60 14 62 18" ${S(c)}/><ellipse cx="36" cy="26" rx="2.5" ry="5" transform="rotate(50 36 26)" ${S(c)}/>`,
  },
  { id: "lotus", name: "Lotus", tile: 70, draw: (c) => lotus(18, 18, 0.9, c) + lotus(53, 53, 0.9, c) },
  {
    id: "jaali",
    name: "Jaali",
    tile: 40,
    draw: (c) =>
      `<circle cx="0" cy="0" r="20" ${S(c)}/><circle cx="40" cy="0" r="20" ${S(c)}/><circle cx="0" cy="40" r="20" ${S(c)}/><circle cx="40" cy="40" r="20" ${S(c)}/><circle cx="20" cy="20" r="20" ${S(c)}/>`,
  },
  {
    id: "damask",
    name: "Damask",
    tile: 80,
    draw: (c) =>
      `<path d="M40 6C48 18 58 22 58 34 58 44 48 48 40 40 32 48 22 44 22 34 22 22 32 18 40 6Z" ${S(c)}/><path d="M40 40V70M30 62C34 56 46 56 50 62" ${S(c)}/><circle cx="40" cy="28" r="4" ${S(c)}/>` +
      `<path d="M0 46C6 52 6 60 0 66M80 46C74 52 74 60 80 66" ${S(c)}/>`,
  },
  { id: "kolam", name: "Kolam", tile: 40, draw: kolamTile },
  {
    id: "art-deco",
    name: "Art Deco",
    tile: 40,
    draw: (c) => `<path d="M0 40A20 20 0 0 1 40 40M6 40A14 14 0 0 1 34 40M12 40A8 8 0 0 1 28 40" ${S(c)}/><path d="M-20 20A20 20 0 0 1 20 20M20 20A20 20 0 0 1 60 20" ${S(c, 0.8)}/>`,
  },
  {
    id: "botanical",
    name: "Botanical Leaves",
    tile: 80,
    draw: (c) =>
      `<path d="M14 66C22 46 34 34 52 26" ${S(c)}/>` +
      [[24, 50, -40], [32, 40, -50], [42, 32, -60], [22, 42, 40], [34, 30, 30]]
        .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="7" transform="rotate(${r} ${x} ${y})" ${S(c, 1)}/>`)
        .join("") +
      `<circle cx="62" cy="64" r="2" fill="${c}"/>`,
  },
  { id: "dots", name: "Minimal Dots", tile: 20, draw: (c) => `<circle cx="10" cy="10" r="1.4" fill="${c}"/>` },
  { id: "diagonal", name: "Diagonal Lines", tile: 16, draw: (c) => `<path d="M-4 4L4-4M0 16L16 0M12 20L20 12" ${S(c, 1)}/>` },
  {
    id: "gold-dust",
    name: "Gold Dust",
    tile: 90,
    draw: (c) =>
      [[8, 12, 1.2], [40, 6, 0.8], [70, 20, 1.6], [22, 44, 0.9], [55, 50, 1.3], [84, 62, 0.8], [12, 78, 1.5], [46, 82, 0.9], [74, 86, 1.1], [32, 26, 0.6], [62, 34, 0.7]]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`)
        .join(""),
  },
  { id: "starry", name: "Starry Night", tile: 90, draw: (c) => star4(15, 18, 4, c) + star4(62, 30, 3, c) + star4(35, 66, 5, c) + star4(80, 78, 2.5, c) + `<circle cx="48" cy="10" r="1" fill="${c}"/><circle cx="8" cy="52" r="1" fill="${c}"/>` },
  {
    id: "parchment",
    name: "Parchment Grain",
    tile: 160,
    draw: (c) =>
      `<filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter><rect width="160" height="160" fill="${c}" filter="url(#n)"/>`,
  },
];

export const PATTERN_BY_ID = new Map(PATTERNS.map((x) => [x.id, x]));

const HEX = /^#[0-9a-fA-F]{6}$/;

/** CSS background-image value for a pattern, or "none". */
export function patternImage(id: string, color: string): string {
  const def = PATTERN_BY_ID.get(id);
  if (!def || def.id === "none" || !HEX.test(color)) return "none";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${def.tile}" height="${def.tile}" viewBox="0 0 ${def.tile} ${def.tile}">${def.draw(color)}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function patternTileSize(id: string, scale: number): number {
  return Math.round((PATTERN_BY_ID.get(id)?.tile ?? 40) * scale);
}

// Run: node --test tests/   (Node 24 strips TypeScript types natively)
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BORDER_BY_ID, BORDERS, LAYOUT_BY_ID, LAYOUTS, PHOTO_FRAME_IDS, SECTION_PRESETS, SURFACE_BY_ID } from "../lib/design/catalog.ts";
import { applyTheme, DEFAULT_DESIGN, designWarnings, setColor, setLanguage, themeToDesign, variationsFor } from "../lib/design/compose.ts";
import { contrastRatio } from "../lib/design/contrast.ts";
import { FONT_PAIR_BY_ID, FONT_PAIRS, getFontPair, pairSupports } from "../lib/design/fonts.ts";
import { PALETTE_BY_ID, PALETTES } from "../lib/design/palettes.ts";
import { PATTERN_BY_ID, PATTERNS, patternImage } from "../lib/design/patterns.ts";
import { decodeDesign, encodeDesign, MAX_SHARE_LENGTH, sanitizeDesign } from "../lib/design/sanitize.ts";
import { THEMES } from "../lib/design/themes.ts";

const unique = (ids: string[]) => new Set(ids).size === ids.length;

const b64url = (s: string) => Buffer.from(s, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

describe("catalogues", () => {
  it("have unique ids", () => {
    for (const list of [THEMES, PALETTES, PATTERNS, BORDERS, LAYOUTS, FONT_PAIRS, SECTION_PRESETS]) {
      assert.ok(unique(list.map((x) => x.id)), `duplicate id in ${list[0]?.id}`);
    }
  });

  it("meet the PRD Phase 1 minimums", () => {
    assert.ok(THEMES.length >= 24);
    assert.equal(LAYOUTS.length, 8);
    assert.ok(BORDERS.length - 1 >= 16);
    assert.ok(PATTERNS.length - 1 >= 12);
    assert.ok(FONT_PAIRS.length >= 8);
    assert.ok(PALETTES.length >= 20);
    assert.ok(PHOTO_FRAME_IDS.size >= 6);
    assert.ok(SECTION_PRESETS.length >= 6);
  });

  it("every theme references existing options", () => {
    for (const t of THEMES) {
      assert.ok(PALETTE_BY_ID.has(t.palette), `${t.id} palette`);
      assert.ok(LAYOUT_BY_ID.has(t.layout), `${t.id} layout`);
      assert.ok(BORDER_BY_ID.has(t.border), `${t.id} border`);
      assert.ok(PATTERN_BY_ID.has(t.pattern), `${t.id} pattern`);
      assert.ok(SURFACE_BY_ID.has(t.surface), `${t.id} surface`);
      assert.ok(FONT_PAIR_BY_ID.has(t.fontPair), `${t.id} font pair`);
      assert.ok(PHOTO_FRAME_IDS.has(t.photoFrame), `${t.id} photo frame`);
      assert.ok(SECTION_PRESETS.some((s) => s.id === t.sectionPreset), `${t.id} section preset`);
    }
  });

  it("every theme produces a design with no readability warnings", () => {
    for (const t of THEMES) {
      const warns = designWarnings(themeToDesign(t)).filter((w) => w.level === "warn");
      assert.deepEqual(warns.map((w) => w.id), [], `${t.id} has contrast problems`);
    }
  });
});

describe("palettes are readable (WCAG)", () => {
  for (const p of PALETTES) {
    it(p.id, () => {
      const c = p.colors;
      assert.ok(contrastRatio(c.text, c.cardBg) >= 4.5, `text/card ${contrastRatio(c.text, c.cardBg)}`);
      assert.ok(contrastRatio(c.text, c.pageBg) >= 4.5, `text/page ${contrastRatio(c.text, c.pageBg)}`);
      assert.ok(contrastRatio(c.onAccent, c.accent) >= 4.5, `onAccent/accent ${contrastRatio(c.onAccent, c.accent)}`);
      assert.ok(contrastRatio(c.heading, c.pageBg) >= 3, `heading/page ${contrastRatio(c.heading, c.pageBg)}`);
      assert.ok(contrastRatio(c.sectionHeadingText, c.sectionHeadingBg) >= 3, "section heading");
    });
  }
});

describe("compose", () => {
  it("applying a theme keeps the biodata language", () => {
    const hi = setLanguage(DEFAULT_DESIGN, "hi");
    const next = applyTheme(hi, "modern-minimal");
    assert.equal(next.language, "hi");
    assert.equal(next.themeId, "modern-minimal");
  });

  it("Hindi never uses a font pair without Devanagari support", () => {
    for (const t of THEMES) {
      const d = setLanguage(themeToDesign(t), "hi");
      assert.ok(pairSupports(getFontPair(d.typography.pairId), "hi"), `${t.id} → ${d.typography.pairId}`);
    }
  });

  it("offers four distinct one-click variations", () => {
    const v = variationsFor(DEFAULT_DESIGN);
    assert.equal(v.length, 4);
    assert.ok(unique(v.map((x) => x.design.border.styleId)));
    for (const x of v) assert.equal(x.design.layoutId, DEFAULT_DESIGN.layoutId);
  });

  it("warns about unreadable custom colours and offers a fix", () => {
    const bad = setColor(DEFAULT_DESIGN, "text", DEFAULT_DESIGN.colors.cardBg);
    const w = designWarnings(bad).find((x) => x.id === "contrast-text-cardBg");
    assert.ok(w?.fix);
    const fixed = w.fix.apply(bad);
    assert.ok(contrastRatio(fixed.colors.text, fixed.colors.cardBg) >= 4.5);
  });
});

describe("share links (untrusted input)", () => {
  it("round-trips a design", () => {
    const d = themeToDesign(THEMES[5]);
    assert.deepEqual(decodeDesign(encodeDesign(d)), sanitizeDesign(d));
  });

  it("never carries personal data", () => {
    const withProfile = { ...DEFAULT_DESIGN, fullName: "Ananya", profile: { values: { phone: "999" } } } as unknown as typeof DEFAULT_DESIGN;
    const json = Buffer.from(encodeDesign(withProfile).replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
    assert.ok(!json.includes("Ananya"));
    assert.ok(!json.includes("999"));
    assert.ok(!json.includes("profile"));
  });

  it("rejects malformed and oversized codes", () => {
    assert.equal(decodeDesign(null), null);
    assert.equal(decodeDesign(""), null);
    assert.equal(decodeDesign("<script>"), null);
    assert.equal(decodeDesign("a".repeat(MAX_SHARE_LENGTH + 1)), null);
    assert.equal(decodeDesign(b64url("not json")), null);
  });

  it("replaces unknown ids, injected colours and out-of-range numbers", () => {
    const evil = {
      themeId: "../../etc",
      layoutId: "L99",
      colors: { text: "red;background:url(https://evil.example)", heading: "#12345G", accent: "#AbCdEf" },
      border: { styleId: "javascript:alert(1)", width: 9999, opacity: -5, inset: "10" },
      backgroundPattern: { patternId: "x", opacity: 99, scale: -1 },
      typography: { pairId: "T01", headingScale: 50, bodyScale: Number.NaN },
      section: { heading: "<img>", spacing: "compact" },
    };
    const d = decodeDesign(b64url(JSON.stringify(evil)))!;
    assert.ok(d);
    assert.equal(d.themeId, DEFAULT_DESIGN.themeId);
    assert.equal(d.layoutId, DEFAULT_DESIGN.layoutId);
    assert.equal(d.colors.text, DEFAULT_DESIGN.colors.text);
    assert.equal(d.colors.heading, DEFAULT_DESIGN.colors.heading);
    assert.equal(d.colors.accent, "#ABCDEF");
    assert.equal(d.border.styleId, DEFAULT_DESIGN.border.styleId);
    assert.equal(d.border.width, 8);
    assert.equal(d.border.opacity, 0.2);
    assert.equal(d.border.inset, DEFAULT_DESIGN.border.inset);
    assert.equal(d.backgroundPattern.opacity, 0.4);
    assert.equal(d.backgroundPattern.scale, 0.5);
    assert.equal(d.typography.headingScale, 1.3);
    assert.equal(d.typography.bodyScale, 1);
    assert.equal(d.section.heading, DEFAULT_DESIGN.section.heading);
    assert.equal(d.section.spacing, "compact");
  });
});

describe("patterns", () => {
  it("only accept #rrggbb colours (no CSS/SVG injection)", () => {
    assert.equal(patternImage("paisley", "red\"/><script>"), "none");
    assert.equal(patternImage("unknown", "#112233"), "none");
    assert.equal(patternImage("none", "#112233"), "none");
    assert.match(patternImage("paisley", "#112233"), /^url\("data:image\/svg\+xml,/);
  });
});

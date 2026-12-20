/**
 * Self-hosted fonts (next/font). No request ever goes to Google from the browser.
 * UI fonts are preloaded in the root layout; biodata fonts load only on design routes
 * and are not preloaded — the browser fetches a file only when the chosen pair uses it.
 */
import {
  Cinzel,
  Cormorant_Garamond,
  DM_Sans,
  EB_Garamond,
  Great_Vibes,
  Hind,
  Inter,
  Lato,
  Libre_Baskerville,
  Lora,
  Martel,
  Mukta,
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
  Playfair_Display,
  Rozha_One,
  Source_Sans_3,
  Tiro_Devanagari_Hindi,
} from "next/font/google";

// ---- UI fonts (root layout) ----
export const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

// ---- Biodata fonts (design routes only) ----
// next/font options must be literal objects (no spreads/variables) — it is analysed at build time.
// Every biodata font: display "swap", preload false.

const cormorant = Cormorant_Garamond({ display: "swap", preload: false, subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cormorant" });
const lato = Lato({ display: "swap", preload: false, subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato" });
const cinzel = Cinzel({ display: "swap", preload: false, subsets: ["latin"], variable: "--font-cinzel" });
const baskerville = Libre_Baskerville({ display: "swap", preload: false, subsets: ["latin"], variable: "--font-baskerville" });
const ebGaramond = EB_Garamond({ display: "swap", preload: false, subsets: ["latin"], variable: "--font-eb-garamond" });
const sourceSans = Source_Sans_3({ display: "swap", preload: false, subsets: ["latin"], variable: "--font-source-sans" });
const lora = Lora({ display: "swap", preload: false, subsets: ["latin"], variable: "--font-lora" });
const dmSans = DM_Sans({ display: "swap", preload: false, subsets: ["latin"], variable: "--font-dm-sans" });
const tiro = Tiro_Devanagari_Hindi({ display: "swap", preload: false, subsets: ["devanagari", "latin"], weight: "400", variable: "--font-tiro" });
const notoSansDeva = Noto_Sans_Devanagari({ display: "swap", preload: false, subsets: ["devanagari", "latin"], variable: "--font-noto-sans-deva" });
const notoSerifDeva = Noto_Serif_Devanagari({ display: "swap", preload: false, subsets: ["devanagari", "latin"], variable: "--font-noto-serif-deva" });
const hind = Hind({ display: "swap", preload: false, subsets: ["devanagari", "latin"], weight: ["400", "500", "600"], variable: "--font-hind" });
const mukta = Mukta({ display: "swap", preload: false, subsets: ["devanagari", "latin"], weight: ["400", "500", "700"], variable: "--font-mukta" });
const martel = Martel({ display: "swap", preload: false, subsets: ["devanagari", "latin"], weight: ["400", "600", "800"], variable: "--font-martel" });
const rozha = Rozha_One({ display: "swap", preload: false, subsets: ["devanagari", "latin"], weight: "400", variable: "--font-rozha" });
const greatVibes = Great_Vibes({ display: "swap", preload: false, subsets: ["latin"], weight: "400", variable: "--font-great-vibes" });

export const uiFontVariables = [playfair.variable, inter.variable].join(" ");

export const designFontVariables = [
  cormorant, lato, cinzel, baskerville, ebGaramond, sourceSans, lora, dmSans, tiro,
  notoSansDeva, notoSerifDeva, hind, mukta, martel, rozha, greatVibes,
]
  .map((f) => f.variable)
  .join(" ");

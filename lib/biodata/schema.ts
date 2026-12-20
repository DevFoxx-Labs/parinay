import type { BiodataLanguage } from "../design/types.ts";

export type Bi = { en: string; hi: string };

export type SectionId = "header" | "personal" | "birth" | "career" | "family" | "lifestyle" | "about" | "partner" | "contact";

export type FieldKey =
  // header
  | "documentTitle" | "invocation" | "fullName" | "tagline"
  // personal
  | "dateOfBirth" | "height" | "location" | "maritalStatus" | "motherTongue" | "religion" | "community" | "complexion" | "bloodGroup"
  // birth
  | "timeOfBirth" | "placeOfBirth" | "rashi" | "nakshatra" | "gotra" | "manglik"
  // career
  | "education" | "college" | "profession" | "organisation" | "income" | "workLocation"
  // family
  | "father" | "fatherOccupation" | "mother" | "motherOccupation" | "siblings" | "familyType" | "familyValues" | "nativePlace"
  // lifestyle
  | "diet" | "hobbies" | "languages"
  // about / partner
  | "aboutMe" | "partnerPreferences"
  // contact
  | "phone" | "email" | "address";

export type IconKey =
  | "user" | "calendar" | "ruler" | "location" | "heart" | "language" | "star" | "graduation" | "briefcase"
  | "building" | "money" | "family" | "home" | "leaf" | "sparkle" | "phone" | "mail" | "clock" | "info";

export interface SelectOption {
  value: string;
  label: Bi;
}

export interface FieldDef {
  key: FieldKey;
  section: SectionId;
  label: Bi;
  input: "text" | "textarea" | "date" | "time" | "select" | "tel" | "email";
  placeholder?: string;
  options?: SelectOption[];
  maxLength: number;
  icon: IconKey;
  /** wide fields span both columns in two-column forms */
  wide?: boolean;
  optionalNote?: string;
}

const o = (value: string, en: string, hi: string): SelectOption => ({ value, label: { en, hi } });

function heightOptions(): SelectOption[] {
  const out: SelectOption[] = [];
  for (let inches = 54; inches <= 78; inches++) {
    const ft = Math.floor(inches / 12);
    const inch = inches % 12;
    const cm = Math.round(inches * 2.54);
    const text = `${ft}′${inch}″ (${cm} cm)`;
    out.push(o(text, text, text));
  }
  return out;
}

export const FIELDS: FieldDef[] = [
  // ---------- header
  { key: "documentTitle", section: "header", label: { en: "Document title", hi: "शीर्षक" }, input: "text", placeholder: "Marriage Biodata", maxLength: 40, icon: "sparkle" },
  { key: "invocation", section: "header", label: { en: "Blessing line (optional)", hi: "मंगल पंक्ति (वैकल्पिक)" }, input: "text", placeholder: "e.g. ॥ श्री गणेशाय नमः ॥", maxLength: 60, icon: "sparkle", optionalNote: "Shown above the title. Leave empty for none." },
  { key: "fullName", section: "header", label: { en: "Full name", hi: "पूरा नाम" }, input: "text", placeholder: "Your full name", maxLength: 60, icon: "user" },
  { key: "tagline", section: "header", label: { en: "A line about you", hi: "आपके बारे में एक पंक्ति" }, input: "text", placeholder: "A blend of tradition, values and a modern outlook.", maxLength: 110, icon: "sparkle", wide: true },
  // ---------- personal
  { key: "dateOfBirth", section: "personal", label: { en: "Date of birth", hi: "जन्म तिथि" }, input: "date", maxLength: 10, icon: "calendar" },
  { key: "height", section: "personal", label: { en: "Height", hi: "ऊँचाई" }, input: "select", options: heightOptions(), maxLength: 20, icon: "ruler" },
  { key: "location", section: "personal", label: { en: "Current city", hi: "वर्तमान शहर" }, input: "text", placeholder: "Prayagraj, UP", maxLength: 60, icon: "location" },
  {
    key: "maritalStatus", section: "personal", label: { en: "Marital status", hi: "वैवाहिक स्थिति" }, input: "select", maxLength: 30, icon: "heart",
    options: [o("never-married", "Never Married", "अविवाहित"), o("divorced", "Divorced", "तलाकशुदा"), o("widowed", "Widowed", "विधवा / विधुर"), o("awaiting-divorce", "Awaiting Divorce", "तलाक प्रक्रिया में")],
  },
  { key: "motherTongue", section: "personal", label: { en: "Mother tongue", hi: "मातृभाषा" }, input: "text", placeholder: "Hindi", maxLength: 40, icon: "language" },
  { key: "religion", section: "personal", label: { en: "Religion", hi: "धर्म" }, input: "text", placeholder: "Optional", maxLength: 40, icon: "star", optionalNote: "Optional — leave empty to hide." },
  { key: "community", section: "personal", label: { en: "Community", hi: "समुदाय" }, input: "text", placeholder: "Optional", maxLength: 60, icon: "family", optionalNote: "Optional — leave empty to hide." },
  { key: "complexion", section: "personal", label: { en: "Complexion", hi: "वर्ण" }, input: "text", placeholder: "Optional", maxLength: 30, icon: "user", optionalNote: "Optional — many families leave this out." },
  { key: "bloodGroup", section: "personal", label: { en: "Blood group", hi: "रक्त समूह" }, input: "select", maxLength: 4, icon: "heart", options: ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"].map((g) => o(g, g, g)) },
  // ---------- birth
  { key: "timeOfBirth", section: "birth", label: { en: "Time of birth", hi: "जन्म समय" }, input: "time", maxLength: 8, icon: "clock" },
  { key: "placeOfBirth", section: "birth", label: { en: "Place of birth", hi: "जन्म स्थान" }, input: "text", placeholder: "Varanasi", maxLength: 60, icon: "location" },
  { key: "rashi", section: "birth", label: { en: "Rashi", hi: "राशि" }, input: "text", placeholder: "Optional", maxLength: 30, icon: "star" },
  { key: "nakshatra", section: "birth", label: { en: "Nakshatra", hi: "नक्षत्र" }, input: "text", placeholder: "Optional", maxLength: 30, icon: "star" },
  { key: "gotra", section: "birth", label: { en: "Gotra", hi: "गोत्र" }, input: "text", placeholder: "Optional", maxLength: 40, icon: "family" },
  {
    key: "manglik", section: "birth", label: { en: "Manglik", hi: "मांगलिक" }, input: "select", maxLength: 20, icon: "star",
    options: [o("no", "No", "नहीं"), o("yes", "Yes", "हाँ"), o("anshik", "Anshik (partial)", "आंशिक"), o("unknown", "Don't know", "पता नहीं")],
  },
  // ---------- career
  { key: "education", section: "career", label: { en: "Education", hi: "शिक्षा" }, input: "text", placeholder: "M.Tech (Computer Science)", maxLength: 80, icon: "graduation" },
  { key: "college", section: "career", label: { en: "College / University", hi: "कॉलेज / विश्वविद्यालय" }, input: "text", placeholder: "Optional", maxLength: 80, icon: "graduation" },
  { key: "profession", section: "career", label: { en: "Profession", hi: "व्यवसाय" }, input: "text", placeholder: "Software Engineer", maxLength: 60, icon: "briefcase" },
  { key: "organisation", section: "career", label: { en: "Organisation", hi: "संस्थान" }, input: "text", placeholder: "Company or organisation", maxLength: 80, icon: "building" },
  { key: "income", section: "career", label: { en: "Annual income", hi: "वार्षिक आय" }, input: "text", placeholder: "₹ 18 LPA", maxLength: 30, icon: "money" },
  { key: "workLocation", section: "career", label: { en: "Work location", hi: "कार्य स्थान" }, input: "text", placeholder: "Bengaluru", maxLength: 60, icon: "location" },
  // ---------- family
  { key: "father", section: "family", label: { en: "Father", hi: "पिता" }, input: "text", placeholder: "Shri ...", maxLength: 60, icon: "user" },
  { key: "fatherOccupation", section: "family", label: { en: "Father's occupation", hi: "पिता का व्यवसाय" }, input: "text", placeholder: "Retd. Govt. Officer", maxLength: 60, icon: "briefcase" },
  { key: "mother", section: "family", label: { en: "Mother", hi: "माता" }, input: "text", placeholder: "Smt. ...", maxLength: 60, icon: "user" },
  { key: "motherOccupation", section: "family", label: { en: "Mother's occupation", hi: "माता का व्यवसाय" }, input: "text", placeholder: "Homemaker", maxLength: 60, icon: "briefcase" },
  { key: "siblings", section: "family", label: { en: "Siblings", hi: "भाई-बहन" }, input: "text", placeholder: "One elder brother (married)", maxLength: 100, icon: "family", wide: true },
  { key: "familyType", section: "family", label: { en: "Family type", hi: "परिवार का प्रकार" }, input: "select", maxLength: 20, icon: "home", options: [o("nuclear", "Nuclear", "एकल"), o("joint", "Joint", "संयुक्त")] },
  { key: "familyValues", section: "family", label: { en: "Family values", hi: "पारिवारिक मूल्य" }, input: "select", maxLength: 20, icon: "home", options: [o("traditional", "Traditional", "पारंपरिक"), o("moderate", "Moderate", "मध्यम"), o("liberal", "Liberal", "उदार")] },
  { key: "nativePlace", section: "family", label: { en: "Native place", hi: "मूल निवास" }, input: "text", placeholder: "Optional", maxLength: 60, icon: "location" },
  // ---------- lifestyle
  {
    key: "diet", section: "lifestyle", label: { en: "Diet", hi: "आहार" }, input: "select", maxLength: 20, icon: "leaf",
    options: [o("vegetarian", "Vegetarian", "शाकाहारी"), o("eggetarian", "Eggetarian", "अंडाहारी"), o("non-vegetarian", "Non-vegetarian", "मांसाहारी"), o("vegan", "Vegan", "वीगन"), o("jain", "Jain", "जैन आहार")],
  },
  { key: "hobbies", section: "lifestyle", label: { en: "Hobbies & interests", hi: "रुचियाँ" }, input: "text", placeholder: "Classical music, travel, cooking", maxLength: 120, icon: "sparkle", wide: true },
  { key: "languages", section: "lifestyle", label: { en: "Languages known", hi: "ज्ञात भाषाएँ" }, input: "text", placeholder: "Hindi, English", maxLength: 80, icon: "language" },
  // ---------- about & partner
  { key: "aboutMe", section: "about", label: { en: "About me", hi: "मेरे बारे में" }, input: "textarea", placeholder: "I am a positive, family-oriented person who values honesty and mutual respect.", maxLength: 420, icon: "user", wide: true },
  { key: "partnerPreferences", section: "partner", label: { en: "Partner preferences", hi: "जीवनसाथी की अपेक्षाएँ" }, input: "textarea", placeholder: "A well-educated, kind and value-driven life partner who respects family.", maxLength: 420, icon: "heart", wide: true },
  // ---------- contact
  { key: "phone", section: "contact", label: { en: "Phone", hi: "फ़ोन" }, input: "tel", placeholder: "+91 …", maxLength: 20, icon: "phone" },
  { key: "email", section: "contact", label: { en: "Email", hi: "ईमेल" }, input: "email", placeholder: "Optional", maxLength: 80, icon: "mail" },
  { key: "address", section: "contact", label: { en: "Address", hi: "पता" }, input: "text", placeholder: "Optional", maxLength: 140, icon: "home", wide: true },
];

export const FIELD_BY_KEY = new Map(FIELDS.map((f) => [f.key, f]));

export interface SectionDef {
  id: Exclude<SectionId, "header">;
  title: Bi;
  icon: IconKey;
}

export const SECTIONS: SectionDef[] = [
  { id: "personal", title: { en: "Personal Profile", hi: "व्यक्तिगत विवरण" }, icon: "user" },
  { id: "birth", title: { en: "Birth Details", hi: "जन्म विवरण" }, icon: "star" },
  { id: "career", title: { en: "Education & Career", hi: "शिक्षा एवं व्यवसाय" }, icon: "graduation" },
  { id: "family", title: { en: "Family Background", hi: "पारिवारिक विवरण" }, icon: "family" },
  { id: "lifestyle", title: { en: "Lifestyle", hi: "जीवनशैली" }, icon: "leaf" },
  { id: "about", title: { en: "About Me", hi: "मेरे बारे में" }, icon: "user" },
  { id: "partner", title: { en: "Partner Preferences", hi: "जीवनसाथी की अपेक्षाएँ" }, icon: "heart" },
  { id: "contact", title: { en: "Contact", hi: "संपर्क" }, icon: "phone" },
];

export const SECTION_BY_ID = new Map(SECTIONS.map((s) => [s.id, s]));

export type ProfileValues = Partial<Record<FieldKey, string>>;

export interface PhotoCrop {
  /** vertical focus 0–100 (%) */
  y: number;
  /** 1–2.5 */
  zoom: number;
}

export interface BiodataProfile {
  values: ProfileValues;
  photoId: string | null;
  photoCrop: PhotoCrop;
}

export const DEFAULT_CROP: PhotoCrop = { y: 30, zoom: 1 };

export const EMPTY_PROFILE: BiodataProfile = { values: {}, photoId: null, photoCrop: DEFAULT_CROP };

export const DOC_STRINGS = {
  title: { en: "Marriage Biodata", hi: "विवाह बायोडाटा" },
  age: { en: "Age", hi: "आयु" },
  years: { en: "years", hi: "वर्ष" },
} satisfies Record<string, Bi>;

export function t(bi: Bi, lang: BiodataLanguage): string {
  return bi[lang];
}

/** Whole years between a YYYY-MM-DD date and `today`. */
export function ageFrom(dob: string | undefined, today = new Date()): number | null {
  if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) return null;
  const [y, m, d] = dob.split("-").map(Number);
  let age = today.getFullYear() - y;
  const before = today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d);
  if (before) age--;
  return age >= 0 && age < 120 ? age : null;
}

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_HI = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];

export function formatDate(iso: string, lang: BiodataLanguage): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${(lang === "hi" ? MONTHS_HI : MONTHS_EN)[m - 1]} ${y}`;
}

export function formatTime(hhmm: string): string {
  const m = /^(\d{2}):(\d{2})/.exec(hhmm);
  if (!m) return hhmm;
  const h = Number(m[1]);
  return `${((h + 11) % 12) + 1}:${m[2]} ${h < 12 ? "AM" : "PM"}`;
}

/** The text shown on the biodata for a field, or null when empty (empty = hidden). */
export function displayValue(key: FieldKey, values: ProfileValues, lang: BiodataLanguage, today = new Date()): string | null {
  const raw = values[key]?.trim();
  if (!raw) return null;
  const def = FIELD_BY_KEY.get(key);
  if (key === "dateOfBirth") {
    const age = ageFrom(raw, today);
    return age === null ? formatDate(raw, lang) : `${formatDate(raw, lang)} · ${age} ${DOC_STRINGS.years[lang]}`;
  }
  if (def?.input === "time") return formatTime(raw);
  if (def?.input === "select" && def.options) {
    const opt = def.options.find((x) => x.value === raw);
    return opt ? opt.label[lang] : raw;
  }
  return raw;
}

export function sectionRows(section: SectionDef["id"], values: ProfileValues, lang: BiodataLanguage, today = new Date()) {
  return FIELDS.filter((f) => f.section === section)
    .map((f) => ({ key: f.key, icon: f.icon, label: f.label[lang], value: displayValue(f.key, values, lang, today), long: f.input === "textarea" }))
    .filter((r): r is typeof r & { value: string } => r.value !== null);
}

export function initials(name: string | undefined): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "♥";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** Sanitise untrusted stored profile values: known keys, strings only, length-capped. */
export function sanitizeProfile(input: unknown): BiodataProfile {
  if (typeof input !== "object" || input === null) return { ...EMPTY_PROFILE, values: {} };
  const src = input as { values?: unknown; photoId?: unknown; photoCrop?: unknown };
  const values: ProfileValues = {};
  if (typeof src.values === "object" && src.values !== null) {
    for (const f of FIELDS) {
      const v = (src.values as Record<string, unknown>)[f.key];
      if (typeof v === "string" && v.length) values[f.key] = v.slice(0, f.maxLength);
    }
  }
  const photoId = typeof src.photoId === "string" && /^[a-z0-9-]{1,64}$/.test(src.photoId) ? src.photoId : null;
  const crop = (typeof src.photoCrop === "object" && src.photoCrop !== null ? src.photoCrop : {}) as Record<string, unknown>;
  const clamp = (v: unknown, min: number, max: number, d: number) =>
    typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d;
  return { values, photoId, photoCrop: { y: clamp(crop.y, 0, 100, DEFAULT_CROP.y), zoom: clamp(crop.zoom, 1, 2.5, 1) } };
}

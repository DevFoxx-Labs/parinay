import privacy from "@/content/legal/privacy.json";
import terms from "@/content/legal/terms.json";
import cookies from "@/content/legal/cookies.json";
import { siteConfig } from "@/lib/site-config";

export type LegalLang = "en" | "hi";

interface NoticeBody {
  title: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
}

interface NoticeSource {
  slug: string;
  version: string;
  last_updated: string;
  draft: boolean;
  en: NoticeBody;
  hi?: NoticeBody;
}

export interface Notice extends NoticeBody {
  slug: string;
  version: string;
  lastUpdated: string;
  draft: boolean;
  lang: LegalLang;
  availableLangs: LegalLang[];
}

const SOURCES: NoticeSource[] = [privacy, terms, cookies];

export const LEGAL_SLUGS = SOURCES.map((s) => s.slug);

function fill(text: string): string {
  const values: Record<string, string> = {
    companyName: siteConfig.companyName,
    companyAddress: siteConfig.companyAddress,
    supportEmail: siteConfig.supportEmail,
    grievanceOfficerName: siteConfig.grievanceOfficerName,
    grievanceOfficerEmail: siteConfig.grievanceOfficerEmail,
    grievanceOfficerPhone: siteConfig.grievanceOfficerPhone,
    grievanceAckHours: String(siteConfig.grievanceAckHours),
    grievanceResolveDays: String(siteConfig.grievanceResolveDays),
  };
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) => values[key] ?? match);
}

export function getNotice(slug: string, lang: LegalLang = "en"): Notice | null {
  const source = SOURCES.find((s) => s.slug === slug);
  if (!source) return null;
  const body = (lang === "hi" && source.hi) || source.en;
  return {
    slug: source.slug,
    version: source.version,
    lastUpdated: source.last_updated,
    draft: source.draft,
    lang: body === source.hi ? "hi" : "en",
    availableLangs: source.hi ? ["en", "hi"] : ["en"],
    title: body.title,
    summary: fill(body.summary),
    sections: body.sections.map((s) => ({ heading: s.heading, body: s.body.map(fill) })),
  };
}

export function listNotices() {
  return SOURCES.map((s) => ({
    slug: s.slug,
    title: s.en.title,
    titleHi: s.hi?.title ?? null,
    version: s.version,
    lastUpdated: s.last_updated,
  }));
}

/** e.g. "terms@2026-12-19;privacy@2026-12-19" — for the consent ledger in Phase 3. */
export function noticeVersionString(): string {
  return SOURCES.map((s) => `${s.slug}@${s.version}`).join(";");
}

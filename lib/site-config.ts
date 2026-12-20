/**
 * Company + grievance details. Real values come from env (server-side only, never NEXT_PUBLIC_).
 * Until the owner supplies them, clearly marked placeholders are rendered.
 */
const PLACEHOLDER = (label: string) => `[TO BE CONFIRMED: ${label}]`;

function env(key: string, label: string): string {
  const value = process.env[key]?.trim();
  return value ? value : PLACEHOLDER(label);
}

export const siteConfig = {
  brand: "VivahPatra",
  tagline: "Marriage Biodata Studio",
  get companyName() {
    return env("LEGAL_COMPANY_NAME", "legal entity name");
  },
  get companyAddress() {
    return env("LEGAL_COMPANY_ADDRESS", "registered address");
  },
  get supportEmail() {
    return env("SUPPORT_EMAIL", "support email");
  },
  get grievanceOfficerName() {
    return env("GRIEVANCE_OFFICER_NAME", "Grievance Officer name");
  },
  get grievanceOfficerEmail() {
    return env("GRIEVANCE_OFFICER_EMAIL", "Grievance Officer email");
  },
  get grievanceOfficerPhone() {
    return env("GRIEVANCE_OFFICER_PHONE", "Grievance Officer phone");
  },
  grievanceAckHours: 48,
  grievanceResolveDays: 30,
};

export type SiteConfig = typeof siteConfig;

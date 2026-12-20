import type { FieldKey, ProfileValues, SectionId } from "./schema.ts";

export type StepId = "personal" | "career" | "family" | "lifestyle" | "design" | "export";

export interface StepDef {
  id: StepId;
  number: number;
  title: string;
  subtitle: string;
  sections: SectionId[];
  /** step counts as complete when these fields are filled */
  keyFields: FieldKey[];
}

export const STEPS: StepDef[] = [
  { id: "personal", number: 1, title: "Personal Details", subtitle: "Name, photo, birth details", sections: ["header", "personal", "birth"], keyFields: ["fullName", "dateOfBirth"] },
  { id: "career", number: 2, title: "Education & Career", subtitle: "Studies and work", sections: ["career"], keyFields: ["education", "profession"] },
  { id: "family", number: 3, title: "Family Details", subtitle: "Parents, siblings, values", sections: ["family"], keyFields: ["father", "mother"] },
  { id: "lifestyle", number: 4, title: "Lifestyle & Preferences", subtitle: "About you, partner, contact", sections: ["lifestyle", "about", "partner", "contact"], keyFields: ["aboutMe"] },
  { id: "design", number: 5, title: "Design Studio", subtitle: "Theme, layout, colours", sections: [], keyFields: [] },
  { id: "export", number: 6, title: "Preview & Export", subtitle: "Check and download", sections: [], keyFields: [] },
];

export function isStepComplete(step: StepDef, values: ProfileValues): boolean {
  if (!step.keyFields.length) return false;
  return step.keyFields.every((k) => (values[k] ?? "").trim().length > 0);
}

export type DesignTab =
  | "themes" | "layouts" | "borders" | "backgrounds" | "patterns" | "typography" | "colors" | "photo" | "ornaments" | "sections";

export const DESIGN_TABS: { id: DesignTab; title: string }[] = [
  { id: "themes", title: "Themes" },
  { id: "layouts", title: "Layouts" },
  { id: "borders", title: "Borders & Frames" },
  { id: "backgrounds", title: "Backgrounds" },
  { id: "patterns", title: "Patterns" },
  { id: "typography", title: "Typography" },
  { id: "colors", title: "Color Palettes" },
  { id: "photo", title: "Photo Frames" },
  { id: "ornaments", title: "Ornaments & Accents" },
  { id: "sections", title: "Section Styles" },
];

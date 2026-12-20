import type { Metadata } from "next";
import { StudioApp } from "@/components/studio/StudioApp";

export const metadata: Metadata = {
  title: "Design Studio",
  description: "Fill in your details once, then mix themes, layouts, borders, patterns, fonts and colours with a live A4 preview.",
};

export default function StudioPage() {
  return <StudioApp />;
}

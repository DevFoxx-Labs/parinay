import { designFontVariables } from "@/lib/fonts";

/** Design routes load the biodata font families (self-hosted, not preloaded). */
export default function DesignLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${designFontVariables} flex min-h-full flex-1 flex-col`}>{children}</div>;
}

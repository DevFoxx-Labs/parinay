import type { Metadata, Viewport } from "next";
import "./globals.css";
import { uiFontVariables } from "@/lib/fonts";
import { ToastHost } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: {
    default: "VivahPatra — Marriage Biodata Studio",
    template: "%s · VivahPatra",
  },
  description:
    "Design a beautiful marriage biodata in minutes. Mix 30+ themes, layouts, borders, patterns, fonts and colour palettes, preview live and download a print-ready A4 PDF. Your details stay on your device.",
  applicationName: "VivahPatra",
};

export const viewport: Viewport = {
  themeColor: "#7e1a35",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${uiFontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <ToastHost />
      </body>
    </html>
  );
}

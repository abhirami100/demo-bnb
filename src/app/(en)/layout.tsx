import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "../globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { rootMetadata } from "@/i18n/metadata";

export const metadata: Metadata = rootMetadata("en");

export const viewport: Viewport = { themeColor: "#f3f0e9", width: "device-width", initialScale: 1 };

/** Root layout for the English site (original URLs). */
export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}

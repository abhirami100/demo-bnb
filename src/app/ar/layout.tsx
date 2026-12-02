import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/noto-kufi-arabic/wght.css";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "../globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { rootMetadata } from "@/i18n/metadata";

export const metadata: Metadata = rootMetadata("ar");

export const viewport: Viewport = { themeColor: "#f3f0e9", width: "device-width", initialScale: 1 };

/** Root layout for the Arabic site (`/ar/…`, right-to-left). */
export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="ar">{children}</SiteShell>;
}

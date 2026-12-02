import type { Metadata } from "next";
import { AboutView } from "@/views/AboutView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("ar", "/aboutus/", "about");

export default function Page() {
  return <AboutView locale="ar" />;
}

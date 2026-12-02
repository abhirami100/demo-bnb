import type { Metadata } from "next";
import { AboutView } from "@/views/AboutView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("en", "/aboutus/", "about");

export default function Page() {
  return <AboutView locale="en" />;
}

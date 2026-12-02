import type { Metadata } from "next";
import { PrivacyView } from "@/views/PrivacyView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("en", "/privacy-policy/", "privacy");

export default function Page() {
  return <PrivacyView locale="en" />;
}

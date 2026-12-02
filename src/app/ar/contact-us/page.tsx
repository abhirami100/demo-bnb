import type { Metadata } from "next";
import { ContactView } from "@/views/ContactView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("ar", "/contact-us/", "contact");

export default function Page() {
  return <ContactView locale="ar" />;
}

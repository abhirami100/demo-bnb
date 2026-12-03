import type { Metadata } from "next";
import { RfqView } from "@/views/RfqView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("en", "/request-quote/", "rfq");

export default function Page() {
  return <RfqView locale="en" />;
}

import type { Metadata } from "next";
import { RfqView } from "@/views/RfqView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("ar", "/request-quote/", "rfq");

export default function Page() {
  return <RfqView locale="ar" />;
}

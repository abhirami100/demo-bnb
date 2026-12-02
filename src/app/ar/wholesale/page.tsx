import type { Metadata } from "next";
import { WholesaleView } from "@/views/WholesaleView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("ar", "/wholesale/", "wholesale");

export default function Page() {
  return <WholesaleView locale="ar" />;
}

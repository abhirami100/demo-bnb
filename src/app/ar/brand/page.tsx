import type { Metadata } from "next";
import { BrandsView } from "@/views/BrandsView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("ar", "/brand/", "brands");

export default function Page() {
  return <BrandsView locale="ar" />;
}

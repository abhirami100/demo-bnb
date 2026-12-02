import type { Metadata } from "next";
import { BrandsView } from "@/views/BrandsView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("en", "/brand/", "brands");

export default function Page() {
  return <BrandsView locale="en" />;
}

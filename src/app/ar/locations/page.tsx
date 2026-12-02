import type { Metadata } from "next";
import { LocationsView } from "@/views/LocationsView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("ar", "/locations/", "locations");

export default function Page() {
  return <LocationsView locale="ar" />;
}

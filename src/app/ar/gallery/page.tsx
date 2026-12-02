import type { Metadata } from "next";
import { GalleryView } from "@/views/GalleryView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("ar", "/gallery/", "gallery");

export default function Page() {
  return <GalleryView locale="ar" />;
}

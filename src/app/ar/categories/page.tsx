import type { Metadata } from "next";
import { CategoriesView } from "@/views/CategoriesView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("ar", "/categories/", "categories");

export default function Page() {
  return <CategoriesView locale="ar" />;
}

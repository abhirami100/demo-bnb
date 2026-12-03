import type { Metadata } from "next";
import { CategoriesView } from "@/views/CategoriesView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("en", "/categories/", "categories");

export default function Page() {
  return <CategoriesView locale="en" />;
}

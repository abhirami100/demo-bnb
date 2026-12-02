import type { Metadata } from "next";
import { HomeView } from "@/views/HomeView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata: Metadata = pageMetadata("ar", "/", "home", { absoluteTitle: true });

export default function Page() {
  return <HomeView />;
}

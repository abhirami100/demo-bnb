import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationView } from "@/views/LocationsView";
import { BRANCHES, BRANCH_BY_ID, type LocationId } from "@/data/locations";
import { getDict } from "@/i18n";
import { pageMetadata } from "@/i18n/metadata";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BRANCHES.map((b) => ({ city: b.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const b = BRANCH_BY_ID[city as LocationId];
  if (!b) return {};
  const t = getDict("ar");
  const name = t.cities[b.id];
  return pageMetadata("ar", `/locations/${b.id}/`, {
    title: t.seo.location.title(name),
    description: t.seo.location.description(name, b.hq),
  });
}

export default async function Page({ params }: Props) {
  const { city } = await params;
  if (!(city in BRANCH_BY_ID)) notFound();
  return <LocationView locale="ar" id={city as LocationId} />;
}

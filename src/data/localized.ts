import type { Dict, Locale } from "@/i18n";
import type { Brand, GalleryItem } from "./types";
import { BRANDS_AR } from "./ar/brands";

/** Brand tagline, description + product lines in the requested language (names stay as printed). */
export function brandCopy(b: Brand, locale: Locale): { tagline?: string; description: string; lines?: string[] } {
  if (locale === "ar" && BRANDS_AR[b.id]) return BRANDS_AR[b.id];
  return { tagline: b.tagline, description: b.description, lines: b.lines };
}

export const collectionName = (t: Dict, id: GalleryItem["collection"]) => t.collections[id].name;

/** Visible label: the genuine product name when the photo carries one, else "Collection — No. n". */
export const itemLabelT = (t: Dict, item: GalleryItem) => item.title ?? t.common.productNo(collectionName(t, item.collection), item.n);

/** Descriptive alt text for product photos (SEO + accessibility). */
export const itemAltT = (t: Dict, item: GalleryItem) =>
  item.title ? `${item.title} — ${collectionName(t, item.collection)}` : t.common.productAlt(collectionName(t, item.collection), item.n);

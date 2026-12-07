import type { Dict, Locale } from "@/i18n";
import type { Brand, GalleryItem } from "./types";
import type { BestSeller } from "./best-sellers";
import { BRANDS } from "./brands";
import { BRANDS_AR } from "./ar/brands";
import { ART_TITLES_AR } from "./ar/art-titles";
import { brandNameAr } from "./ar/brand-names";

/** Brand tagline, description + product lines in the requested language (names stay as printed). */
export function brandCopy(b: Brand, locale: Locale): { tagline?: string; description: string; lines?: string[] } {
  if (locale === "ar" && BRANDS_AR[b.id]) return BRANDS_AR[b.id];
  return { tagline: b.tagline, description: b.description, lines: b.lines };
}

/** Brand name in the page language (Arabic spelling on /ar/; logos keep the printed name). */
export const brandName = (name: string, locale: Locale) => (locale === "ar" ? brandNameAr(name) : name);

export const collectionName = (t: Dict, id: GalleryItem["collection"]) => t.collections[id].name;

/** The product's own name in the page language (Art & Craft items have one; other photos don't). */
export const titleT = (t: Dict, item: GalleryItem) =>
  item.title && t.locale === "ar" && item.collection === "art-craft" ? (ART_TITLES_AR[item.n] ?? item.title) : item.title;

/** Visible label: the genuine product name when the photo carries one, else "Collection — No. n". */
export const itemLabelT = (t: Dict, item: GalleryItem) => titleT(t, item) ?? t.common.productNo(collectionName(t, item.collection), item.n);

/** Descriptive alt text for product photos (SEO + accessibility). */
export const itemAltT = (t: Dict, item: GalleryItem) =>
  item.title ? `${titleT(t, item)} — ${collectionName(t, item.collection)}` : t.common.productAlt(collectionName(t, item.collection), item.n);

/* ───────── gallery photos and best-seller packshots share the image + lightbox components ───────── */
export type ProductLike = GalleryItem | BestSeller;
export const isBestSeller = (it: ProductLike): it is BestSeller => "category" in it;

const BRAND_NAME_BY_ID = Object.fromEntries(BRANDS.map((b) => [b.id, b.name]));
const loc = (t: Dict): Locale => (t.locale === "ar" ? "ar" : "en");

/** Small label above a product: its collection, or for best sellers its brand (else category). */
export const productKickerT = (t: Dict, it: ProductLike) =>
  isBestSeller(it)
    ? it.brand
      ? brandName(BRAND_NAME_BY_ID[it.brand], loc(t))
      : t.categories.items[it.category].name
    : collectionName(t, it.collection);

/** Product name. `hideNumber` drops the "— No. n" fallback for unnamed gallery photos. */
export const productLabelT = (t: Dict, it: ProductLike, hideNumber = false) =>
  isBestSeller(it) ? it.title[loc(t)] : hideNumber ? (titleT(t, it) ?? collectionName(t, it.collection)) : itemLabelT(t, it);

export const productAltT = (t: Dict, it: ProductLike) =>
  isBestSeller(it) ? `${it.title[loc(t)]} — ${productKickerT(t, it)}` : itemAltT(t, it);

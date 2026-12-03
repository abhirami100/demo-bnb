import type { CollectionId } from "./types";

export type CategoryId = "writing" | "notebooks" | "art-craft" | "school" | "office" | "packaging" | "classroom-tech";

export interface Category {
  id: CategoryId;
  /** Brand ids (see ./brands.ts) that supply this category — taken from each brand's own product copy. */
  brands: string[];
  /** Gallery collections with genuine photos for this category (linked as /gallery/?c=…). */
  collections: CollectionId[];
  /** Card image: a brand product composition already used on the site. */
  image: string;
}

/**
 * "Explore by Category" route (client brief, Dec 2026). Names and summaries live in the i18n
 * dictionaries under `categories.items`. Products are not individually tagged by category yet,
 * so each category links to the brands that carry it and to the gallery collections that show it.
 */
export const CATEGORIES: Category[] = [
  {
    id: "writing",
    brands: ["cello", "montex", "pelikan", "flexoffice"],
    collections: ["pelikan", "flexoffice"],
    image: "/brand-assets/cello.webp",
  },
  {
    id: "notebooks",
    brands: ["bnb", "smartkids", "dbnb", "double-a"],
    collections: ["english-notebook"],
    image: "/brand-assets/smartkid.webp",
  },
  {
    id: "art-craft",
    brands: ["camlin", "pelikan", "flexoffice"],
    collections: ["camlin", "art-craft"],
    image: "/brand-assets/camlin.webp",
  },
  {
    id: "school",
    brands: ["smartkids", "dbnb", "camlin", "pelikan"],
    collections: ["english-notebook", "art-craft"],
    image: "/brand-assets/dbnb-main.webp",
  },
  {
    id: "office",
    brands: ["kangaro", "double-a", "flexoffice", "pelikan"],
    collections: ["flexoffice"],
    image: "/brand-assets/kangaro.webp",
  },
  {
    id: "packaging",
    brands: ["bnb"],
    collections: [],
    image: "/brand-assets/bnb.webp",
  },
  {
    id: "classroom-tech",
    brands: ["boardex"],
    collections: [],
    image: "/brand-assets/boardex-main.webp",
  },
];

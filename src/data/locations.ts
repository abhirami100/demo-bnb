import { SITE } from "./site";

export type LocationId = "riyadh" | "dammam" | "jeddah" | "khamis-mushayt";

export interface Branch {
  id: LocationId;
  hq: boolean;
  /** Street address per branch — not published on the current site yet. Add it here when available. */
  address?: { en: string; ar: string };
  phone: { label: string; href: string };
  email: string;
  /** Google Maps link for "Get directions". Replace with the exact branch pin when available. */
  mapLink: string;
  /** Google Maps embed URL (only the Riyadh head office pin is known today). */
  mapEmbed?: string;
  /** Rough coordinates of the city, used for LocalBusiness structured data. */
  geo: { lat: number; lng: number };
}

const search = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/** Head office + branches, from the current site (Riyadh HQ; Dammam, Jeddah, Khamis Mushayth). */
export const BRANCHES: Branch[] = [
  {
    id: "riyadh",
    hq: true,
    phone: SITE.phone,
    email: SITE.email,
    mapLink: search("BNB GROUP Riyadh"),
    mapEmbed: SITE.mapEmbed,
    geo: { lat: 24.6754, lng: 46.7301 },
  },
  { id: "dammam", hq: false, phone: SITE.phone, email: SITE.email, mapLink: search("Dammam, Saudi Arabia"), geo: { lat: 26.4207, lng: 50.0888 } },
  { id: "jeddah", hq: false, phone: SITE.phone, email: SITE.email, mapLink: search("Jeddah, Saudi Arabia"), geo: { lat: 21.4858, lng: 39.1925 } },
  {
    id: "khamis-mushayt",
    hq: false,
    phone: SITE.phone,
    email: SITE.email,
    mapLink: search("Khamis Mushait, Saudi Arabia"),
    geo: { lat: 18.3, lng: 42.7333 },
  },
];

/** New store (Dec 2026): Zeal International Co. | BnB Group — the first wholesale store in Dammam. Name/address text lives in the dictionaries (common.newStore*). */
export const NEW_STORE = {
  mapLink: "https://maps.app.goo.gl/dFDoXMogCHBN7Zsb6?g_st=ic",
};

export const BRANCH_BY_ID = Object.fromEntries(BRANCHES.map((b) => [b.id, b])) as Record<LocationId, Branch>;

/**
 * Real store / warehouse photography and video.
 *
 * HOW TO ADD MEDIA: put files in `public/stores/` (webp/jpg for photos, mp4 for video, plus a poster
 * image for each video) and add an entry below. Only genuine BnB Group photos — no stock imagery.
 * Entries render on the home page and the branches pages; nothing is shown while the list is empty.
 */
export interface StoreMedia {
  type: "image" | "video";
  src: string;
  /** Poster frame for videos. */
  poster?: string;
  location: LocationId | "warehouse";
  caption: { en: string; ar: string };
}

export const STORE_MEDIA: StoreMedia[] = [
  // { type: "image", src: "/stores/riyadh-showroom.webp", location: "riyadh", caption: { en: "Riyadh head office showroom", ar: "صالة عرض المقر الرئيسي بالرياض" } },
  // { type: "video", src: "/stores/warehouse-tour.mp4", poster: "/stores/warehouse-tour.webp", location: "warehouse", caption: { en: "Inside our warehouse", ar: "من داخل مستودعنا" } },
];

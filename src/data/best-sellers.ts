import type { CategoryId } from "./categories";
import { BEST_SELLER_IMAGES } from "./best-sellers.generated";

/**
 * Best-selling products, from studio packshots uploaded by the client (Dec 2026); originals converted and removed.
 *
 * HOW TO ADD ONE: drop the photo in public/best-seller/, run `node scripts/build-best-sellers.mjs`,
 * then add an entry below using the slug it prints. `home: true` puts it in the home page
 * "Best sellers & trending" rail; every entry is also listed under its category on /categories/.
 */
export interface BestSeller {
  id: string;
  /** Webp base name in /public/gallery/w480 + w960 (see imgSrc). */
  file: string;
  w: number;
  h: number;
  color: string;
  title: { en: string; ar: string };
  /** Brand id from ./brands.ts, when the brand is printed on the pack. */
  brand?: string;
  category: CategoryId;
  home: boolean;
}

type Entry = Omit<BestSeller, "file" | "w" | "h" | "color">;

const ENTRIES: Entry[] = [
  // ── home page rail (in display order) ──
  { id: "tri-mate-pens-product-studio-shot", title: { en: "Cello Tri-Mate ballpoint pens", ar: "أقلام سيلو تراي-ميت" }, brand: "cello", category: "writing", home: true },
  { id: "cello-tri-gold-pen-packaging-shot", title: { en: "Cello Tri-Gold ballpoint pens", ar: "أقلام سيلو تراي-جولد" }, brand: "cello", category: "writing", home: true },
  { id: "pelikan-coloured-pencil-tubes-fan-arrangement", title: { en: "Pelikan coloured pencil tubes", ar: "أقلام تلوين بيليكان في علب أسطوانية" }, brand: "pelikan", category: "art-craft", home: true },
  { id: "bnb-blue-ballpoint-pen-jar", title: { en: "BnB blue ballpoint pen jar", ar: "علبة أقلام حبر جاف زرقاء من بي إن بي" }, brand: "bnb", category: "writing", home: true },
  { id: "colourful-race-car-crayon-box", title: { en: "Colokit race-car crayon box", ar: "ألوان شمعية كولوكيت بعلبة سيارة سباق" }, brand: "flexoffice", category: "art-craft", home: true },
  { id: "laminated-kraft-paper-rolls-trio", title: { en: "BnB laminated kraft paper rolls", ar: "لفائف ورق كرافت مغلّف من بي إن بي" }, brand: "bnb", category: "packaging", home: true },
  { id: "flexoffice-glue-stick-product-display", title: { en: "Flexoffice glue stick", ar: "صمغ أصابع فليكس أوفيس" }, brand: "flexoffice", category: "office", home: true },
  { id: "bnb-penza-ballpoint-pen-packshot", title: { en: "BnB Penza ballpoint pens", ar: "أقلام بينزا للحبر الجاف من بي إن بي" }, brand: "bnb", category: "writing", home: true },
  { id: "colokit-watercolour-palette-and-colour-chart", title: { en: "Colokit watercolour palette", ar: "باليت ألوان مائية كولوكيت" }, brand: "flexoffice", category: "art-craft", home: true },
  { id: "twin-flexoffice-grade-pencil-boxes", title: { en: "Flexoffice GrAde 2B pencils", ar: "أقلام رصاص فليكس أوفيس GrAde 2B" }, brand: "flexoffice", category: "writing", home: true },
  { id: "ex-sign-blue-pen-jar-set", title: { en: "Ex-Sign blue ballpoint pen jar", ar: "علبة أقلام إكس-ساين الزرقاء" }, category: "writing", home: true },

  // ── category pages only ──
  { id: "bnb-tria-clear-ballpoint-pens-packaging", title: { en: "BnB Tria-Clear ballpoint pens", ar: "أقلام تريا-كلير للحبر الجاف من بي إن بي" }, brand: "bnb", category: "writing", home: false },
  { id: "penza-ballpoint-pen-box-and-single-pen", title: { en: "Penza ballpoint pen box", ar: "علبة أقلام بينزا للحبر الجاف" }, brand: "bnb", category: "writing", home: false },
  { id: "pelikan-purple-pencils-studio-display", title: { en: "Pelikan hexagonal pencils", ar: "أقلام رصاص بيليكان سداسية" }, brand: "pelikan", category: "writing", home: false },
  { id: "vibrant-colokit-crayon-set-display", title: { en: "Colokit crayon set", ar: "مجموعة ألوان شمعية كولوكيت" }, brand: "flexoffice", category: "art-craft", home: false },
  { id: "three-overlapping-kraft-wrapping-rolls", title: { en: "BnB kraft wrapping paper rolls", ar: "لفائف ورق تغليف كرافت من بي إن بي" }, brand: "bnb", category: "packaging", home: false },
  { id: "orange-laminated-kraft-wrapping-paper-roll", title: { en: "BnB orange laminated kraft roll", ar: "لفافة ورق كرافت مغلّف برتقالية من بي إن بي" }, brand: "bnb", category: "packaging", home: false },
  { id: "blue-bnb-packaging-design", title: { en: "BnB blue paper pack", ar: "رزمة ورق زرقاء من بي إن بي" }, brand: "bnb", category: "packaging", home: false },
];

export const BEST_SELLERS: BestSeller[] = ENTRIES.map((e) => {
  const img = BEST_SELLER_IMAGES[e.id];
  if (!img) throw new Error(`best-sellers: no optimised image for "${e.id}" — run scripts/build-best-sellers.mjs`);
  return { ...e, ...img };
});

export const HOME_BEST_SELLERS = BEST_SELLERS.filter((b) => b.home);

export const bestSellersIn = (category: CategoryId) => BEST_SELLERS.filter((b) => b.category === category);

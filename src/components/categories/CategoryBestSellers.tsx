"use client";

import { useState } from "react";
import { bestSellersIn } from "@/data/best-sellers";
import type { CategoryId } from "@/data/categories";
import { productLabelT } from "@/data/localized";
import { useI18n } from "@/i18n/I18nProvider";
import { ProductImage } from "@/components/ui/ProductImage";
import { LazyLightbox as Lightbox } from "@/components/ui/LazyLightbox";

/** "Best sellers" thumbnails on a category card; each opens the full-screen viewer. Renders nothing when the category has none. */
export function CategoryBestSellers({ category }: { category: CategoryId }) {
  const { t } = useI18n();
  const items = bestSellersIn(category);
  const [open, setOpen] = useState<number | null>(null);
  if (!items.length) return null;

  return (
    <div className="mt-6">
      <p className="eyebrow text-ink-mute">{t.categories.bestSellersLabel}</p>
      <ul className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
        {items.map((item, i) => (
          <li key={item.id} className="shrink-0">
            <button
              type="button"
              onClick={() => setOpen(i)}
              title={productLabelT(t, item)}
              aria-label={productLabelT(t, item)}
              className="group block size-20 overflow-hidden rounded-2xl bg-white p-2 ring-1 ring-line transition-[box-shadow] duration-300 hover:ring-2 hover:ring-indigo focus-visible:ring-2 focus-visible:ring-indigo sm:size-24"
            >
              <ProductImage item={item} sizes="96px" className="size-full" imgClassName="transition-transform duration-500 ease-out-expo group-hover:scale-[1.06]" />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={open} onChange={setOpen} />
    </div>
  );
}

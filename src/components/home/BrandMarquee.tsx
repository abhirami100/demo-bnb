"use client";

import Link from "next/link";
import { BRAND_LOGOS, BRANDS } from "@/data/brands";
import { brandCopy, brandName } from "@/data/localized";
import { Accent } from "@/components/ui/Accent";
import { useI18n } from "@/i18n/I18nProvider";

/** Lead brands with the strongest homepage visibility (client brief, Dec 2026). */
const FEATURED_IDS = ["cello", "kangaro", "bnb"];
const FEATURED = FEATURED_IDS.map((id) => BRANDS.find((b) => b.id === id)!);

/**
 * Featured brands (Cello, Kangaro, BnB) as large cards, then two counter-scrolling rows of every
 * brand logo we distribute (CSS-only, pauses on hover).
 */
export function BrandMarquee() {
  const { t, l, locale } = useI18n();
  const m = t.home.marquee;
  const rows = [BRAND_LOGOS, [...BRAND_LOGOS].reverse()];
  return (
    <section aria-labelledby="brands-title" className="py-24 lg:py-32">
      <div className="container-x mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow text-indigo">{m.eyebrow}</p>
          <h2 id="brands-title" className="mt-4 text-h2 font-semibold">
            <Accent parts={m.title} />
          </h2>
        </div>
        <Link href={l("/brand/")} className="group inline-flex items-center gap-2 self-start border-b border-ink/30 pb-1 font-medium hover:border-ink sm:self-auto">
          {m.all} <span className="rtl-flip transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
      <ul className="container-x mb-10 grid gap-4 md:grid-cols-3">
        {FEATURED.map((b) => {
          const copy = brandCopy(b, locale);
          return (
            <li key={b.id}>
              <Link
                href={l(`/brand/#${b.id}`)}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-card transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgb(18_19_24/0.45)]"
              >
                <span className="block bg-paper-2/60 p-5">
                  <img src={b.visual} alt="" loading="lazy" className="aspect-[3/2] w-full object-contain transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]" />
                </span>
                <span className="flex flex-1 items-end justify-between gap-4 p-6">
                  <span>
                    <span className="block text-2xl font-semibold tracking-[-0.03em]">{brandName(b.name, locale)}</span>
                    {copy.tagline && <span className="mt-1 line-clamp-2 block text-sm text-ink-soft">{copy.tagline}</span>}
                  </span>
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition-colors group-hover:bg-indigo">
                    <span className="rtl-flip">→</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div dir="ltr" className="space-y-4">
        {rows.map((row, r) => (
          <div key={r} className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <ul
              className="flex w-max shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused]"
              style={{ animation: `marquee ${r ? 46 : 40}s linear infinite ${r ? "reverse" : ""}` }}
            >
              {[...row, ...row].map((b, i) => (
                <li
                  key={i}
                  aria-hidden={i >= row.length}
                  className="grid h-28 w-56 shrink-0 place-items-center rounded-2xl bg-card px-8 transition-colors duration-300 hover:bg-white sm:h-32 sm:w-64"
                >
                  <img src={b.src} alt={i < row.length ? brandName(b.name, locale) : ""} loading="lazy" className="max-h-14 w-auto max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

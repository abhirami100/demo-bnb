"use client";

import Link from "next/link";
import { BRAND_LOGOS, BRANDS } from "@/data/brands";
import { brandName } from "@/data/localized";
import { Accent } from "@/components/ui/Accent";
import { useI18n } from "@/i18n/I18nProvider";

/** Lead brands with the strongest homepage visibility (client brief, Dec 2026). */
const FEATURED_IDS = ["cello", "kangaro", "bnb"];
const FEATURED = FEATURED_IDS.map((id) => BRANDS.find((b) => b.id === id)!);
/** Three logos are too few to fill a wide screen, so the set repeats 4× per half; the track is doubled for a seamless loop. */
const FEATURED_HALF = Array.from({ length: 4 }, () => FEATURED).flat();
const FEATURED_TRACK = [...FEATURED_HALF, ...FEATURED_HALF];
/** The lower rows skip the lead brands, which already have their own row. */
const FEATURED_NAMES = new Set<string>(FEATURED.map((b) => b.name));
const OTHER_LOGOS = BRAND_LOGOS.filter((b) => !FEATURED_NAMES.has(b.name));

/**
 * Featured brands (Cello, Kangaro, BnB) as a marquee of large logos, then two counter-scrolling rows of every
 * brand logo we distribute (CSS-only, pauses on hover).
 */
export function BrandMarquee() {
  const { t, l, locale } = useI18n();
  const m = t.home.marquee;
  const rows = [OTHER_LOGOS, [...OTHER_LOGOS].reverse()];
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
      {/* Lead brands: one row of large logos only, scrolling on its own track above the full list. */}
      <div dir="ltr" className="group mb-6 flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] lg:mb-8">
        <ul
          className="flex w-max shrink-0 gap-5 pr-5 group-hover:[animation-play-state:paused] motion-reduce:[animation:none]"
          style={{ animation: "marquee 30s linear infinite reverse" }}
        >
          {FEATURED_TRACK.map((b, i) => {
            const copy = i >= FEATURED_IDS.length;
            return (
              <li key={i} aria-hidden={copy || undefined} className="shrink-0">
                <Link
                  href={l(`/brand/#${b.id}`)}
                  tabIndex={copy ? -1 : undefined}
                  className="grid h-28 w-56 place-items-center rounded-[1.5rem] bg-card px-8 ring-1 ring-line sm:h-32 sm:w-72 lg:h-36 lg:w-80 lg:px-10"
                >
                  <img
                    src={b.logo}
                    alt={copy ? "" : brandName(b.name, locale)}
                    loading="lazy"
                    className="max-h-14 w-auto max-w-full object-contain sm:max-h-16 lg:max-h-20"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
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

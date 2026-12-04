"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState, type CSSProperties } from "react";
import { BRANDS } from "@/data/brands";
import { countOf } from "@/data/collections";
import { brandCopy, brandName } from "@/data/localized";
import { useI18n } from "@/i18n/I18nProvider";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/** Each brand's own colour (approximated from its logo), used to tint its product stage and tagline. */
const ACCENT: Record<string, string> = {
  cello: "#d71f26",
  kangaro: "#1d4f9c",
  bnb: "#2b3194",
  camlin: "#e5651c",
  smartkids: "#0e8fc9",
  montex: "#c8102e",
  flexoffice: "#2e9a46",
  pelikan: "#1a3a8c",
  boardex: "#3d4652",
  dbnb: "#2a5db0",
  "double-a": "#1e4596",
};

/** All brands with a sticky, scroll-spied index on desktop. */
export function BrandList() {
  const [active, setActive] = useState(BRANDS[0].id);
  const { t, l, locale } = useI18n();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    BRANDS.forEach((b) => {
      const el = document.getElementById(b.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="container-x pb-24 lg:pb-36">
      <div className="grid gap-10 lg:grid-cols-12">
        <nav aria-label={t.brands.navAria} className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-32 space-y-1">
            {BRANDS.map((b, i) => (
              <li key={b.id}>
                <a
                  href={`#${b.id}`}
                  aria-current={active === b.id ? "true" : undefined}
                  className={cn(
                    "group flex items-baseline gap-3 py-1.5 text-lg tracking-[-0.02em] transition-colors duration-300",
                    active === b.id ? "text-ink" : "text-ink-mute hover:text-ink",
                  )}
                >
                  <span className="w-6 text-xs tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative">
                    {brandName(b.name, locale)}
                    {active === b.id && <motion.span layoutId="brand-dot" className="absolute top-1/2 -end-4 size-1.5 -translate-y-1/2 rounded-full bg-marker" />}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-6 lg:col-span-9 lg:space-y-8">
          {BRANDS.map((b, i) => {
            const copy = brandCopy(b, locale);
            const accent = { "--brand": ACCENT[b.id] ?? "var(--color-indigo)" } as CSSProperties;
            return (
              <article key={b.id} id={b.id} aria-labelledby={`${b.id}-name`} className="scroll-mt-28" style={accent}>
                <Reveal className="group overflow-hidden rounded-[2rem] bg-card ring-1 ring-line/60 sm:rounded-[2.5rem]">
                  {/* product stage, tinted in the brand's own colour */}
                  <div className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_60%,#fff_0%,#fff_35%,color-mix(in_oklab,var(--brand)_16%,var(--color-card))_100%)] px-6 pt-16 pb-6 sm:px-10 sm:pb-8">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--brand)_10%,transparent),transparent)]"
                    />
                    <span className="eyebrow absolute top-5 start-5 rounded-full bg-card/85 px-3 py-1.5 text-ink-soft tabular-nums backdrop-blur sm:top-6 sm:start-6">
                      <span dir="ltr">
                        {String(i + 1).padStart(2, "0")} / {BRANDS.length}
                      </span>
                    </span>
                    {b.logo && (
                      <span className="absolute top-4 end-4 grid h-12 place-items-center rounded-xl bg-white px-3 shadow-[0_8px_24px_-12px_rgb(18_21_77/0.35)] sm:top-5 sm:end-5 sm:h-14 sm:px-4">
                        <img src={b.logo} alt={t.brands.logoAlt(brandName(b.name, locale))} loading="lazy" className="max-h-8 w-auto max-w-[8.5rem] object-contain sm:max-h-9 sm:max-w-[10rem]" />
                      </span>
                    )}
                    <img
                      src={b.visual}
                      alt={t.brands.productsAlt(brandName(b.name, locale))}
                      loading="lazy"
                      className="mx-auto aspect-[16/9] w-full max-w-3xl object-contain transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* name + actions | story + product lines */}
                  <div className="grid gap-8 border-t border-line p-6 sm:p-8 lg:p-10 xl:grid-cols-12 xl:gap-12">
                    <div className="xl:col-span-5">
                      <h2 id={`${b.id}-name`} className="text-h2 font-semibold">
                        {brandName(b.name, locale)}
                      </h2>
                      {copy.tagline && (
                        <p className="mt-3 flex gap-3 text-lg leading-snug font-medium text-[color-mix(in_oklab,var(--brand)_80%,var(--color-ink))]">
                          <span aria-hidden className="mt-[0.6em] h-0.5 w-6 shrink-0 rounded-full bg-[var(--brand)]" />
                          {copy.tagline}
                        </p>
                      )}
                      <div className="mt-7 flex flex-wrap gap-2.5">
                        <Link
                          href={l(`/contact-us/?brand=${encodeURIComponent(b.name)}`)}
                          className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-indigo"
                        >
                          {t.common.enquireNow}
                        </Link>
                        <Link
                          href={l("/request-quote/")}
                          className="inline-flex min-h-11 items-center rounded-full bg-indigo px-5 text-sm font-medium text-paper transition-colors hover:bg-ink"
                        >
                          {t.common.wholesaleQuoteShort}
                        </Link>
                        {b.collection && (
                          <Link
                            href={l(`/gallery/?c=${b.collection}`)}
                            className="group/v inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 px-5 text-sm font-medium transition-colors hover:border-ink"
                          >
                            {t.common.viewProducts(countOf(b.collection))}
                            <svg viewBox="0 0 16 16" className="rtl-flip size-3.5 transition-transform group-hover/v:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                              <path d="M2 8h12M9 3l5 5-5 5" />
                            </svg>
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="xl:col-span-7">
                      <p className="leading-relaxed text-ink-soft">{copy.description}</p>
                      {copy.lines && (
                        <div className="mt-7 rounded-2xl bg-paper/70 p-4 sm:p-5">
                          <p className="eyebrow text-ink-mute">
                            {t.brands.linesLabel} <span className="tabular-nums">· {copy.lines.length}</span>
                          </p>
                          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t.brands.linesAria(brandName(b.name, locale))}>
                            {copy.lines.map((line) => (
                              <li key={line} className="rounded-full bg-card px-3 py-1 text-xs text-ink-soft ring-1 ring-line">
                                {line}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Accent } from "@/components/ui/Accent";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CatalogueLink } from "@/components/ui/CatalogueLink";
import { CATEGORIES, type Category, type CategoryId } from "@/data/categories";
import { BRANDS } from "@/data/brands";
import { countOf } from "@/data/collections";
import { SITE } from "@/data/site";
import { cn } from "@/lib/cn";
import { getDict, localize, type Locale } from "@/i18n";
import { brandName } from "@/data/localized";
import { bestSellersIn } from "@/data/best-sellers";
import { CategoryBestSellers } from "@/components/categories/CategoryBestSellers";

const BRAND_NAME = Object.fromEntries(BRANDS.map((b) => [b.id, b.name]));

/** Soft backdrop behind each category's product shot, so the grid reads as a set of distinct aisles. */
const TONE: Record<CategoryId, string> = {
  writing: "bg-sky/45",
  notebooks: "bg-apricot/40",
  "art-craft": "bg-coral/30",
  school: "bg-sage/45",
  office: "bg-mist",
  packaging: "bg-sun/30",
  "classroom-tech": "bg-lime/35",
};

/**
 * Bento layout for 7 cards with no orphan row:
 *   md (2 cols):  W W | N A | S O | P C
 *   xl (3 cols):  W W N | A S O | P C C
 */
const WIDE: Partial<Record<CategoryId, string>> = {
  writing: "md:col-span-2",
  "classroom-tech": "xl:col-span-2",
};

const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={cn("rtl-flip size-3.5", className)} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);

/** "Explore by Category": product-based navigation that links each category to its brands and photos. */
export function CategoriesView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const c = t.categories;
  const l = (p: string) => localize(locale, p);

  return (
    <>
      <PageHero
        crumb={c.crumb}
        title={<Accent parts={c.title} className="text-indigo" />}
        intro={<p>{c.intro}</p>}
        aside={
          <div className="mt-8 flex flex-wrap gap-3 empty:hidden">
            <CatalogueLink />
          </div>
        }
      />

      {/* quick jump to any category */}
      <nav aria-label={c.jumpLabel} className="container-x pb-8 lg:pb-12">
        <ol className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {CATEGORIES.map((cat, i) => (
            <li key={cat.id} className="shrink-0">
              <a
                href={`#${cat.id}`}
                className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-card/60 ps-2 pe-4 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <span className="grid size-7 place-items-center rounded-full bg-ink/[0.06] text-[0.7rem] tabular-nums transition-colors group-hover:bg-paper/15">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {c.items[cat.id].name}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section aria-label={c.crumb} className="container-x pb-16 lg:pb-24">
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <li key={cat.id} id={cat.id} className={cn("scroll-mt-28", WIDE[cat.id])}>
              <CategoryCard cat={cat} index={i} wide={!!WIDE[cat.id]} locale={locale} />
            </li>
          ))}
        </ul>
      </section>

      {/* closing call to action: send a list / browse by brand */}
      <section aria-labelledby="categories-cta" className="container-x pb-24 lg:pb-32">
        <div className="grain relative isolate overflow-hidden rounded-[2rem] bg-indigo-deep p-6 text-paper sm:rounded-[2.5rem] sm:p-10 lg:p-14">
          <div aria-hidden className="pointer-events-none absolute -top-40 -start-32 -z-10 size-[30rem] rounded-full bg-indigo/70 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -end-24 -bottom-48 -z-10 size-[26rem] rounded-full bg-indigo-bright/30 blur-3xl" />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <p className="eyebrow inline-flex items-center gap-3 text-sun">
                <span className="h-px w-8 bg-sun" />
                {c.ctaEyebrow}
              </p>
              <h2 id="categories-cta" className="mt-5 text-h1 font-semibold text-balance">
                <Accent parts={c.ctaTitle} className="text-sun" />
              </h2>
              <p className="mt-5 max-w-xl text-lead text-paper/70">{c.ctaBody}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={l("/request-quote/")} variant="light">
                  {t.common.wholesaleQuote}
                </Button>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-paper/25 py-2 ps-2.5 pe-6 text-[0.95rem] font-medium tracking-[-0.01em] transition-colors duration-500 ease-out-expo hover:border-sun hover:text-sun"
                >
                  <span aria-hidden className="grid size-7 place-items-center rounded-full bg-[#25d366] text-white">
                    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
                    </svg>
                  </span>
                  {t.rfq.whatsapp}
                </a>
                <CatalogueLink tone="dark" />
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-paper/[0.06] p-5 ring-1 ring-paper/10 backdrop-blur sm:p-7 lg:col-span-5">
              <p className="text-lg font-semibold tracking-[-0.02em]">{c.byBrand}</p>
              <ul className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
                {BRANDS.map((b) => (
                  <li key={b.id}>
                    <Link
                      href={l(`/brand/#${b.id}`)}
                      aria-label={brandName(b.name, locale)}
                      className="grid h-16 place-items-center rounded-xl bg-white px-3 text-ink transition-transform duration-500 ease-out-expo hover:-translate-y-0.5"
                    >
                      {b.logo ? (
                        <img src={b.logo} alt="" loading="lazy" className="max-h-9 w-auto max-w-full object-contain" />
                      ) : (
                        <span className="text-sm font-semibold">{brandName(b.name, locale)}</span>
                      )}
                    </Link>
                  </li>
                ))}
                {/* last tile completes the grid (11 brands + this = 3 or 4 full rows) */}
                <li>
                  <Link
                    href={l("/brand/")}
                    className="group flex h-16 items-center justify-center gap-1.5 rounded-xl bg-sun px-2 text-center text-xs leading-tight font-semibold sm:gap-2 sm:px-3 sm:text-sm text-ink transition-colors hover:bg-paper"
                  >
                    {t.common.exploreByBrand}
                    <Arrow className="shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function CategoryCard({ cat, index, wide, locale }: { cat: Category; index: number; wide: boolean; locale: Locale }) {
  const t = getDict(locale);
  const c = t.categories;
  const l = (p: string) => localize(locale, p);
  const copy = c.items[cat.id];
  const total = cat.collections.reduce((n, col) => n + countOf(col), 0);

  return (
    <Reveal
      delay={(index % 3) * 0.06}
      className={cn(
        "group/card flex h-full flex-col overflow-hidden rounded-[2rem] bg-card ring-1 ring-line/60 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(18_21_77/0.35)]",
        wide && "lg:grid lg:grid-cols-2",
      )}
    >
      {/* product shot */}
      <div className={cn("relative overflow-hidden p-6 sm:p-8", TONE[cat.id], wide && "lg:flex lg:items-center")}>
        <span className="absolute top-5 start-5 text-sm font-semibold text-ink/50 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        {total > 0 && (
          <span className="absolute top-4 end-4 rounded-full bg-card/80 px-3 py-1 text-xs font-medium text-ink-soft backdrop-blur">
            {c.productCount(total)}
          </span>
        )}
        <img
          src={cat.image}
          alt=""
          loading={index < 3 ? "eager" : "lazy"}
          className={cn(
            "mx-auto aspect-[3/2] w-full object-contain transition-transform duration-700 ease-out-expo group-hover/card:scale-[1.04]",
            wide && "lg:aspect-[4/3]",
          )}
        />
      </div>

      {/* details */}
      <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
        <h2 className="text-h3 font-semibold">{copy.name}</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">{copy.summary}</p>

        <p className="eyebrow mt-6 text-ink-mute">{c.brandsLabel}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {cat.brands.map((id) => (
            <li key={id}>
              <Link
                href={l(`/brand/#${id}`)}
                className="inline-flex min-h-9 items-center rounded-full border border-line px-3.5 text-sm font-medium transition-colors hover:border-indigo hover:text-indigo"
              >
                {brandName(BRAND_NAME[id], locale)}
              </Link>
            </li>
          ))}
        </ul>

        <CategoryBestSellers category={cat.id} />

        <div className="mt-auto pt-7">
          {cat.collections.length > 0 ? (
            <>
              <p className="eyebrow text-ink-mute">{c.productsLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {cat.collections.map((col) => (
                  <li key={col}>
                    <Link
                      href={l(`/gallery/?c=${col}`)}
                      className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-indigo"
                    >
                      {t.collections[col].short}
                      <span className="text-paper/60 tabular-nums">{countOf(col)}</span>
                      <Arrow className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : bestSellersIn(cat.id).length > 0 ? null : (
            <p className="rounded-2xl border border-dashed border-ink/15 px-4 py-3 text-sm leading-relaxed text-ink-mute">{c.noProducts}</p>
          )}

          <Link
            href={l(`/contact-us/?brand=${encodeURIComponent(copy.name)}`)}
            className="group mt-6 flex items-center justify-between gap-4 border-t border-line pt-5 text-sm font-medium transition-colors hover:text-indigo"
          >
            {c.enquire}
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-indigo group-hover:bg-indigo group-hover:text-paper">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Accent } from "@/components/ui/Accent";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CatalogueLink } from "@/components/ui/CatalogueLink";
import { CATEGORIES } from "@/data/categories";
import { BRANDS } from "@/data/brands";
import { countOf } from "@/data/collections";
import { getDict, localize, type Locale } from "@/i18n";

const BRAND_NAME = Object.fromEntries(BRANDS.map((b) => [b.id, b.name]));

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
          <div className="mt-8 flex flex-wrap gap-3">
            <CatalogueLink />
          </div>
        }
      />

      <section aria-label={c.crumb} className="container-x pb-24 lg:pb-32">
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {CATEGORIES.map((cat, i) => {
            const copy = c.items[cat.id];
            return (
              <li key={cat.id} id={cat.id} className="scroll-mt-28">
                <Reveal delay={(i % 3) * 0.06} className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-card">
                  <div className="bg-paper-2/60 p-6">
                    <img
                      src={cat.image}
                      alt=""
                      loading={i < 3 ? "eager" : "lazy"}
                      className="aspect-[3/2] w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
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
                            {BRAND_NAME[id]}
                          </Link>
                        </li>
                      ))}
                    </ul>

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
                                  <span aria-hidden className="rtl-flip transition-transform group-hover:translate-x-0.5">→</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <p className="text-sm text-ink-mute">{c.noProducts}</p>
                      )}
                      <Link
                        href={l(`/contact-us/?brand=${encodeURIComponent(copy.name)}`)}
                        className="mt-5 inline-flex items-center gap-2 border-b border-ink/30 pb-0.5 text-sm font-medium hover:border-ink"
                      >
                        {c.enquire} <span aria-hidden className="rtl-flip">→</span>
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-wrap items-center gap-4 rounded-[2rem] bg-paper-2 p-7 sm:p-10">
          <p className="me-auto text-xl font-semibold tracking-[-0.02em]">{c.byBrand}</p>
          <Button href={l("/brand/")}>{t.common.exploreByBrand}</Button>
          <Button href={l("/request-quote/")} variant="outline">
            {t.common.wholesaleQuote}
          </Button>
        </div>
      </section>
    </>
  );
}

import { PageHero } from "@/components/ui/PageHero";
import { Accent } from "@/components/ui/Accent";
import { WholesaleForm } from "@/components/wholesale/WholesaleForm";
import { CatalogueLink } from "@/components/ui/CatalogueLink";
import { SITE } from "@/data/site";
import { getDict, type Locale } from "@/i18n";

/**
 * Dedicated RFQ landing page (client brief): the full quotation form first, with the
 * how-it-works steps and quick contact options beside it. Shares the form with /wholesale/.
 */
export function RfqView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const r = t.rfq;

  return (
    <>
      <PageHero
        crumb={r.crumb}
        title={<Accent parts={r.title} className="text-indigo" />}
        intro={<p>{r.intro}</p>}
        parent={{ label: t.nav.wholesale, href: "/wholesale/" }}
      />

      <section aria-label={r.crumb} className="container-x pb-24 lg:pb-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="grain relative isolate overflow-hidden rounded-[2rem] bg-indigo-deep p-5 sm:rounded-[2.5rem] sm:p-8 lg:col-span-8 lg:p-10">
            <div aria-hidden className="pointer-events-none absolute -top-40 -start-32 -z-10 size-[30rem] rounded-full bg-indigo/60 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -end-32 -bottom-48 -z-10 size-[26rem] rounded-full bg-indigo-bright/25 blur-3xl" />
            <WholesaleForm source="rfq" />
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:col-span-4">
            <ol aria-label={r.stepsAria} className="rounded-[2rem] bg-ink p-7 text-paper">
              {r.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-4 border-t border-paper/10 py-4 first:border-t-0 first:pt-0 last:pb-0">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun text-sm font-semibold text-ink">{i + 1}</span>
                  <span className="pt-1 font-medium">{step}</span>
                </li>
              ))}
            </ol>

            <div className="rounded-[2rem] bg-card p-7">
              <p className="font-semibold">{r.help}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                <li>
                  {t.common.tollFree}:{" "}
                  <a href={SITE.tollFree.href} dir="ltr" className="font-medium text-ink hover:text-indigo">
                    {SITE.tollFree.label}
                  </a>
                </li>
                <li>
                  {t.common.email}:{" "}
                  <a href={`mailto:${SITE.email}`} className="font-medium text-ink hover:text-indigo">
                    {SITE.email}
                  </a>
                </li>
                <li>{t.hours[0]}</li>
              </ul>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex min-h-12 items-center justify-between rounded-full bg-[#25d366] px-6 font-medium text-white transition-opacity hover:opacity-90"
              >
                {r.whatsapp}
                <span aria-hidden className="rtl-flip">→</span>
              </a>
            </div>

            <CatalogueLink className="w-full justify-center" />
          </aside>
        </div>
      </section>
    </>
  );
}

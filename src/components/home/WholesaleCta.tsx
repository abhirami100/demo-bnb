"use client";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Accent } from "@/components/ui/Accent";
import { useI18n } from "@/i18n/I18nProvider";
import { AUDIENCE_ICONS } from "@/components/wholesale/icons";
import { CatalogueLink } from "@/components/ui/CatalogueLink";

/** Home page wholesale lead-generation band: who we supply + "Request a Quotation" (RFQ page). */
export function WholesaleCta() {
  const { t, l } = useI18n();
  const w = t.home.wholesale;
  return (
    <section aria-labelledby="wholesale-title" className="container-x pb-24 lg:pb-36">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-paper-2 p-6 sm:rounded-[2.5rem] sm:p-10 lg:p-16">
        <img
          src="/brand-assets/bnb.webp"
          alt=""
          aria-hidden
          loading="lazy"
          className="pointer-events-none absolute -end-6 -bottom-14 -z-10 hidden w-[24rem] opacity-90 lg:block"
        />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow inline-flex items-center gap-3 text-indigo">
              <span className="h-px w-8 bg-indigo" />
              {w.eyebrow}
            </p>
            <SplitReveal as="h2" className="mt-6 text-h1 font-semibold">
              <span id="wholesale-title">
                <Accent parts={w.title} className="text-indigo" />
              </span>
            </SplitReveal>
            <p className="mt-6 max-w-xl text-lead text-ink-soft">{w.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={l("/request-quote/")}>{t.common.wholesaleQuote}</Button>
              <Button href={l("/wholesale/")} variant="outline">
                {w.secondary}
              </Button>
              <CatalogueLink />
            </div>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-6 lg:pb-64">
            {w.audiences.map((a, i) => (
              <li key={a}>
                <Reveal delay={i * 0.06} className="flex h-full items-center gap-4 rounded-2xl bg-card/90 p-5 backdrop-blur">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo text-paper">{AUDIENCE_ICONS[i]}</span>
                  <span className="font-medium">{a}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

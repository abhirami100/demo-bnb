import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Accent } from "@/components/ui/Accent";
import { Button } from "@/components/ui/Button";
import { WholesaleForm } from "@/components/wholesale/WholesaleForm";
import { AUDIENCE_ICONS } from "@/components/wholesale/icons";
import { BranchCards } from "@/components/locations/StoresSection";
import { BRANDS } from "@/data/brands";
import { SITE } from "@/data/site";
import { getDict, localize, type Locale } from "@/i18n";
import { brandName } from "@/data/localized";

/** Wholesale landing page: audiences, brands, process, Saudi/GCC coverage, quote form and FAQ. */
export function WholesaleView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const w = t.wholesale;
  const l = (p: string) => localize(locale, p);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale === "ar" ? "ar-SA" : "en",
    mainEntity: w.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <PageHero
        crumb={w.crumb}
        title={<Accent parts={w.title} className="text-indigo" />}
        intro={<p>{w.intro}</p>}
        aside={
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="#quote">{w.jump}</Button>
            <a href={SITE.tollFree.href} className="text-sm text-ink-soft hover:text-ink">
              {t.common.tollFree}: <span dir="ltr" className="font-medium text-ink">{SITE.tollFree.label}</span>
            </a>
          </div>
        }
      />

      {/* who we supply */}
      <section aria-labelledby="who-h" className="container-x pb-24 lg:pb-32">
        <p className="eyebrow text-indigo">{w.whoEyebrow}</p>
        <SplitReveal as="h2" className="mt-5 max-w-3xl text-h2 font-semibold">
          <span id="who-h">
            <Accent parts={w.whoTitle} className="text-indigo" />
          </span>
        </SplitReveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {w.audiences.map((a, i) => (
            <li key={a.title}>
              <Reveal delay={i * 0.06} className="flex h-full flex-col rounded-[1.75rem] bg-card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-indigo text-paper">{AUDIENCE_ICONS[i]}</span>
                <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em]">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{a.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* brands available wholesale — genuine product line-ups */}
      <section aria-labelledby="brands-h" className="border-y border-line bg-card py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 id="brands-h" className="max-w-2xl text-h2 font-semibold">
              {w.brandsTitle}
            </h2>
            <Link href={l("/brand/")} className="group inline-flex items-center gap-2 self-start border-b border-ink/30 pb-1 font-medium hover:border-ink">
              {t.home.marquee.all} <span className="rtl-flip transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {BRANDS.map((b) => (
              <li key={b.id}>
                <Link href={l(`/brand/#${b.id}`)} className="group block rounded-[1.5rem] bg-paper p-4 transition-colors hover:bg-paper-2">
                  <img
                    src={b.visual}
                    alt={t.brands.productsAlt(brandName(b.name, locale))}
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-2xl object-contain transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  />
                  <span className="mt-3 block text-center text-sm font-medium">{brandName(b.name, locale)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* why + how it works */}
      <section aria-labelledby="steps-h" className="container-x py-24 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-indigo">{w.whyEyebrow}</p>
            <ul className="mt-8 space-y-6">
              {t.why.map((y, i) => (
                <li key={y.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-line pt-6">
                  <span className="text-sm font-medium text-marker tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-semibold">{y.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{y.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow text-indigo">{w.stepsEyebrow}</p>
            <SplitReveal as="h2" className="mt-5 text-h2 font-semibold">
              <span id="steps-h">
                <Accent parts={w.stepsTitle} className="text-indigo" />
              </span>
            </SplitReveal>
            <ol className="mt-10 grid gap-4 sm:grid-cols-3">
              {w.steps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 0.08} className="flex h-full flex-col rounded-[1.75rem] bg-ink p-7 text-paper">
                    <span className="grid size-11 place-items-center rounded-full bg-sun font-semibold text-ink">{i + 1}</span>
                    <h3 className="mt-8 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-paper/70">{s.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>

            {/* Saudi Arabia & GCC */}
            <div className="mt-6 rounded-[1.75rem] bg-sun p-7 lg:p-9">
              <p className="eyebrow">{w.regionEyebrow}</p>
              <h3 className="mt-4 text-h3 font-semibold">
                <Accent parts={w.regionTitle} />
              </h3>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink/80">{w.regionBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* quote form */}
      <section id="quote" aria-labelledby="quote-h" className="grain relative isolate scroll-mt-24 overflow-clip bg-indigo-deep py-24 text-paper lg:py-32">
        {/* ambient glow + faint grid */}
        <div aria-hidden className="pointer-events-none absolute -top-56 -start-40 -z-10 size-[44rem] rounded-full bg-indigo/60 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -end-40 -bottom-64 -z-10 size-[38rem] rounded-full bg-indigo-bright/25 blur-3xl" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_75%)]"
        />
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 lg:[@media(max-height:820px)]:top-24">
              <p className="eyebrow inline-flex items-center gap-3 text-sun">
                <span className="h-px w-8 bg-sun" />
                {w.formEyebrow}
              </p>
              <h2 id="quote-h" className="mt-5 text-h2 font-semibold">
                <Accent parts={w.formTitle} className="text-sun" />
              </h2>
              <p className="mt-5 text-paper/70 lg:[@media(max-height:820px)]:mt-3">{w.formBody}</p>

              {/* what happens after submitting */}
              <div className="mt-9 lg:[@media(max-height:820px)]:mt-6">
                <p className="eyebrow text-paper/50">{w.form.nextTitle}</p>
                <ol aria-label={t.rfq.stepsAria} className="mt-4 space-y-0">
                  {t.rfq.steps.map((stepText, i) => (
                    <li key={stepText} className="relative flex gap-4 pb-5 last:pb-0 lg:[@media(max-height:820px)]:pb-3">
                      {i < t.rfq.steps.length - 1 && <span aria-hidden className="absolute start-[0.9375rem] top-8 bottom-0 w-px bg-paper/15" />}
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun text-sm font-semibold text-ink">{i + 1}</span>
                      <span className="pt-1 font-medium">{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* direct contact */}
              <ul className="mt-9 grid gap-2.5 lg:[@media(max-height:820px)]:mt-6">
                <li>
                  <a href={SITE.tollFree.href} className="group flex items-center gap-4 rounded-2xl bg-paper/[0.06] p-4 ring-1 ring-paper/10 backdrop-blur transition-colors hover:ring-sun/50">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun/15 text-sun">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-paper/50">{t.common.tollFree}</span>
                      <span dir="ltr" className="block font-medium group-hover:text-sun">{SITE.tollFree.label}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="group flex items-center gap-4 rounded-2xl bg-paper/[0.06] p-4 ring-1 ring-paper/10 backdrop-blur transition-colors hover:ring-sun/50">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun/15 text-sun">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-paper/50">{t.common.email}</span>
                      <span className="block truncate font-medium group-hover:text-sun">{SITE.email}</span>
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-4 lg:[@media(max-height:820px)]:hidden rounded-2xl bg-paper/[0.06] p-4 ring-1 ring-paper/10 backdrop-blur">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun/15 text-sun">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                  </span>
                  <span className="text-sm leading-snug text-paper/70">
                    {t.hours[0]}
                    <br />
                    {t.hours[1]}
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="rounded-[2rem] bg-paper/[0.04] p-5 ring-1 ring-paper/10 backdrop-blur-sm sm:rounded-[2.5rem] sm:p-8 lg:col-span-8 lg:p-10">
            <WholesaleForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="container-x py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="faq-h" className="text-h2 font-semibold lg:col-span-4">
            {w.faqEyebrow}
          </h2>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {w.faq.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-transform duration-500 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* branches */}
      <section aria-label={t.footer.branchesTitle} className="container-x pb-24 lg:pb-36">
        <BranchCards />
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}

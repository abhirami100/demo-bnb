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
                    alt={t.brands.productsAlt(b.name)}
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-2xl object-contain transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  />
                  <span className="mt-3 block text-center text-sm font-medium">{b.name}</span>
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
      <section id="quote" aria-labelledby="quote-h" className="scroll-mt-24 bg-paper-2 py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-indigo">{w.formEyebrow}</p>
            <h2 id="quote-h" className="mt-5 text-h2 font-semibold">
              <Accent parts={w.formTitle} className="text-indigo" />
            </h2>
            <p className="mt-5 text-ink-soft">{w.formBody}</p>
            <ul className="mt-8 space-y-2 text-sm text-ink-soft">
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
          </div>
          <div className="lg:col-span-8">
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

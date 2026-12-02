import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Accent";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE } from "@/data/site";
import { getDict, localize, type Locale } from "@/i18n";

export function ContactView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const c = t.contact;
  const l = (p: string) => localize(locale, p);
  const cards = [
    {
      k: c.address,
      body: (
        <>
          {c.headOffice}: {t.cities.riyadh}
          {locale === "ar" ? "، " : ", "}
          {t.country}
          <br />
          {c.branches}: {[t.cities.dammam, t.cities.jeddah, t.cities["khamis-mushayt"]].join(" · ")}
          <br />
          <Link href={l("/locations/")} className="text-base font-medium text-indigo hover:underline">
            {t.home.stores.all} <span className="rtl-flip">→</span>
          </Link>
        </>
      ),
    },
    {
      k: c.information,
      body: (
        <>
          <a href={SITE.phone.href} dir="ltr" className="hover:text-indigo">
            {SITE.phone.label}
          </a>
          <br />
          <a href={SITE.tollFree.href} dir="ltr" className="hover:text-indigo">
            {SITE.tollFree.label}
          </a>{" "}
          <span className="text-ink-mute">({t.common.tollFreeSuffix})</span>
          <br />
          <a href={`mailto:${SITE.email}`} className="hover:text-indigo">
            {SITE.email}
          </a>
        </>
      ),
    },
    {
      k: c.open,
      body: (
        <>
          {t.hours[0]}
          <br />
          {t.hours[1]}
        </>
      ),
    },
  ];

  return (
    <>
      <PageHero
        crumb={c.crumb}
        title={<Accent parts={c.title} className="text-indigo" />}
        intro={
          <p>
            {t.copy.contactCta} {t.copy.contactCtaSub}.
          </p>
        }
      />
      <section aria-label={c.formAria} className="container-x pb-24 lg:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* form stays pinned below the fixed header while the info cards scroll past (desktop only) */}
          <div className="lg:sticky lg:top-28 lg:col-span-7">
            <ContactForm />
          </div>
          <div className="space-y-4 lg:col-span-5">
            <Reveal className="rounded-[1.5rem] bg-indigo p-7 text-paper">
              <p className="text-lg font-medium">{c.wholesaleNote}</p>
              <Link
                href={l("/wholesale/#quote")}
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-sun px-5 text-sm font-medium text-ink transition-colors hover:bg-paper"
              >
                {t.common.wholesaleQuote}
              </Link>
            </Reveal>
            {cards.map((card, i) => (
              <Reveal key={card.k} delay={i * 0.06} className="rounded-[1.5rem] bg-card p-7">
                <h2 className="eyebrow text-indigo">{card.k}</h2>
                <p className="mt-3 text-lg leading-relaxed">{card.body}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-[1.5rem] bg-[#25d366] p-7 font-medium text-white transition-transform duration-500 hover:-translate-y-1"
              >
                {c.whatsapp} <span aria-hidden className="rtl-flip">→</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
      <section aria-label={c.mapAria} className="container-x pb-24 lg:pb-36">
        <div className="overflow-hidden rounded-[2rem] bg-card">
          <iframe
            src={SITE.mapEmbed}
            title={c.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[26rem] w-full grayscale-[0.4] lg:h-[32rem]"
          />
        </div>
      </section>
    </>
  );
}

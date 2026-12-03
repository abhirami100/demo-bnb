import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Accent } from "@/components/ui/Accent";
import { ContactCta } from "@/components/home/ContactCta";
import { CLIENT_LOGOS, SISTER_KEYS, SITE } from "@/data/site";
import { getDict, type Locale } from "@/i18n";

const PILLARS = [
  { k: "vision", tone: "bg-sun" },
  { k: "mission", tone: "bg-indigo text-paper" },
  { k: "strength", tone: "bg-card" },
] as const;

export function AboutView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const a = t.about;
  return (
    <>
      <PageHero crumb={a.crumb} title={<Accent parts={a.title} className="text-indigo" />} />

      {/* introduction */}
      <section aria-labelledby="intro-h" className="container-x pb-24 lg:pb-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <figure className="overflow-hidden rounded-[2rem] bg-paper-2">
              <img src="/brand-assets/about-pelikan-flatlay.webp" alt={a.photoAlt} width={1136} height={1385} className="aspect-[4/5] w-full object-cover" />
            </figure>
          </Reveal>
          <div className="lg:col-span-7 lg:ps-8">
            <h2 id="intro-h" className="eyebrow text-indigo">
              {a.introHeading}
            </h2>
            <Reveal>
              <p className="mt-6 text-[clamp(1.2rem,1.9vw,1.75rem)] leading-[1.45] tracking-[-0.015em]">{t.copy.aboutIntro}</p>
            </Reveal>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-3">
              <div>
                <dt className="eyebrow text-ink-mute">{t.home.intro.established}</dt>
                <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em]">{SITE.founded}</dd>
              </div>
              <div>
                <dt className="eyebrow text-ink-mute">{t.common.headOffice}</dt>
                <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em]">{t.cities.riyadh}</dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="eyebrow text-ink-mute">{t.home.intro.branches}</dt>
                <dd className="mt-2 text-lg font-medium">{[t.cities.dammam, t.cities.jeddah, t.cities["khamis-mushayt"]].join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* chairman's message (carried over from the live bnbgroup.org About page) */}
      <section aria-labelledby="chairman-h" className="container-x pb-24 lg:pb-36">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgb(18_19_24/0.25)] sm:p-10 lg:p-16">
          {/* soft colour glows + oversized quote mark as a light backdrop */}
          <div aria-hidden className="pointer-events-none absolute -top-40 -end-40 size-[30rem] rounded-full bg-sun/25 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-48 -start-40 size-[28rem] rounded-full bg-indigo/10 blur-3xl" />
          <span
            aria-hidden
            className="serif-accent pointer-events-none absolute -top-10 end-6 text-[16rem] leading-none text-indigo/[0.06] select-none lg:end-12 lg:text-[24rem]"
          >
            ”
          </span>

          <div className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <figure className="relative mx-auto w-full max-w-[15rem] pe-4 pb-4 sm:max-w-[17rem] lg:max-w-[18rem]">
                <span aria-hidden className="absolute start-4 top-4 end-0 bottom-0 rounded-[1.5rem] bg-sun" />
                <img
                  src="/brand-assets/chairman.webp"
                  alt={a.chairmanPhotoAlt}
                  width={1000}
                  height={1045}
                  loading="lazy"
                  className="relative aspect-[1000/1045] w-full rounded-[1.5rem] object-cover shadow-[0_30px_60px_-35px_rgb(18_19_24/0.45)]"
                />
              </figure>
            </Reveal>

            <figure className="lg:col-span-8">
              <h2 id="chairman-h" className="eyebrow flex items-center gap-3 text-indigo">
                <span aria-hidden className="h-px w-8 bg-indigo" />
                {a.chairmanHeading}
              </h2>
              <Reveal>
                <span aria-hidden className="serif-accent mt-6 block h-14 text-[7rem] leading-none text-indigo">
                  “
                </span>
                <blockquote className="mt-2 text-[clamp(1.25rem,2vw,1.8rem)] leading-[1.5] tracking-[-0.015em]">
                  <p>{a.chairmanQuote}</p>
                </blockquote>
              </Reveal>
              <figcaption className="mt-10 flex items-center gap-4 border-t border-line pt-6">
                <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-indigo text-lg font-semibold text-paper">
                  {a.chairmanName.trim().charAt(0)}
                </span>
                <span>
                  <span className="block text-lg font-semibold tracking-[-0.02em]">{a.chairmanName}</span>
                  <span className="mt-0.5 block text-sm text-ink-soft">{a.chairmanRole}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* vision / mission / strength */}
      <section aria-label={a.pillarsAria} className="container-x pb-24 lg:pb-36">
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.08} className={`flex min-h-[22rem] flex-col justify-end rounded-[2rem] p-8 lg:p-10 ${p.tone}`}>
              <div>
                <h2 className="text-h2 font-semibold">{a.pillars[p.k]}</h2>
                <p className="mt-4 leading-relaxed opacity-85">{t.copy[p.k]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* clients */}
      <section aria-labelledby="clients-h" className="border-y border-line bg-card py-24 lg:py-32">
        <div className="container-x">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow text-indigo">{a.clientsEyebrow}</p>
            <SplitReveal as="h2" className="mt-4 text-h2 font-semibold">
              <span id="clients-h">
                <Accent parts={a.clientsTitle} />
              </span>
            </SplitReveal>
          </div>
          {/* Dividers are cell borders (not a coloured gap) so an unfilled last row stays card-white.
              The list overhangs its frame by 1px so the outer right/bottom borders are clipped. */}
          <div className="overflow-hidden rounded-[1.5rem] border border-line">
          <ul className="-mb-px -me-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {CLIENT_LOGOS.map((src, i) => (
              <li key={src} className="group grid aspect-[3/2] place-items-center border-e border-b border-line bg-card p-6">
                <img
                  src={src}
                  alt={a.clientLogo(i + 1)}
                  loading="lazy"
                  className="max-h-20 w-auto max-w-full object-contain grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      {/* sister concerns */}
      <section aria-labelledby="sister-h" className="container-x py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow text-indigo">{a.sisterEyebrow}</p>
            <h2 id="sister-h" className="mt-4 text-h2 font-semibold">
              <Accent parts={a.sisterTitle} />
            </h2>
          </div>
          <ul className="grid grid-cols-2 gap-4 lg:col-span-8 lg:grid-cols-4">
            {SISTER_KEYS.map((s, i) => (
              <li key={s.key}>
                <Reveal delay={i * 0.06} className="flex h-full flex-col items-center justify-between gap-4 rounded-[1.5rem] bg-card p-6 text-center">
                  <img src={s.logo} alt="" loading="lazy" className="h-24 w-auto max-w-full object-contain" />
                  <p className="text-sm font-medium">{t.sister[s.key]}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}

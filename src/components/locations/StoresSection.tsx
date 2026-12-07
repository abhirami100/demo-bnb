"use client";

import Link from "next/link";
import { BRANCHES, STORE_MEDIA } from "@/data/locations";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Accent } from "@/components/ui/Accent";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";

const Pin = () => (
  <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden>
    <path d="M8 1a5 5 0 0 0-5 5c0 3.6 5 9 5 9s5-5.4 5-9a5 5 0 0 0-5-5Zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
  </svg>
);

/** Branch cards: name, role, region, contact, directions and a link to the branch page. */
export function BranchCards({ exclude }: { exclude?: string }) {
  const { t, l, locale } = useI18n();
  const s = t.home.stores;
  const shown = BRANCHES.filter((b) => b.id !== exclude);
  // With all four branches the grid is full, so the "coming soon" card runs the full width underneath.
  const wide = shown.length % 2 === 0;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {shown.map((b, i) => (
        <li key={b.id}>
          <Reveal
            delay={i * 0.06}
            className={cn(
              "flex h-full flex-col rounded-[1.75rem] p-6 lg:p-7",
              b.hq ? "bg-indigo text-paper" : "border border-line bg-card",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span className={cn("eyebrow inline-flex items-center gap-2", b.hq ? "text-sun" : "text-indigo")}>
                <Pin />
                {b.hq ? t.common.headOffice : t.common.branch}
              </span>
              <span className={cn("text-xs", b.hq ? "text-paper/60" : "text-ink-mute")}>{t.locations.regions[b.id]}</span>
            </div>
            <h3 className="mt-6 text-h3 font-semibold">{t.cities[b.id]}</h3>
            {b.address && <p className={cn("mt-2 text-sm", b.hq ? "text-paper/75" : "text-ink-soft")}>{b.address[locale]}</p>}
            <dl className={cn("mt-5 space-y-1 text-sm", b.hq ? "text-paper/80" : "text-ink-soft")}>
              <div>
                <dt className="sr-only">{s.call}</dt>
                <dd>
                  <a href={b.phone.href} dir="ltr" className="hover:underline">
                    {b.phone.label}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.common.email}</dt>
                <dd>
                  <a href={`mailto:${b.email}`} className="hover:underline">
                    {b.email}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              <Link
                href={l(`/locations/${b.id}/`)}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors",
                  b.hq ? "bg-paper text-ink hover:bg-sun" : "bg-ink text-paper hover:bg-indigo",
                )}
              >
                {s.details}
              </Link>
              <a
                href={b.mapLink}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors",
                  b.hq ? "border-paper/30 hover:border-paper" : "border-ink/20 hover:border-ink",
                )}
              >
                {s.directions}
              </a>
            </div>
          </Reveal>
        </li>
      ))}
      <li className={cn(wide && "sm:col-span-2 lg:col-span-4")}>
        <Reveal delay={shown.length * 0.06} className="h-full">
          <ComingSoonCard wide={wide} />
        </Reveal>
      </li>
    </ul>
  );
}

/** Striped shop awning with a scalloped edge (pure CSS). */
const AWNING_MASK =
  "radial-gradient(circle at 50% 0, #000 68%, transparent 70%) bottom / 2.75rem 1.4rem repeat-x, linear-gradient(#000 0 0) top / 100% calc(100% - 1.375rem) no-repeat";

/** "New store — coming soon": a little shopfront with an awning and a swinging sign. */
function ComingSoonCard({ wide }: { wide: boolean }) {
  const { t } = useI18n();
  return (
    <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-indigo-deep text-paper shadow-[0_30px_60px_-30px_rgb(18_21_77/.6)]">
      {/* awning */}
      <div
        aria-hidden
        className="h-14 shrink-0 bg-[repeating-linear-gradient(90deg,var(--color-sun)_0_2.75rem,var(--color-paper)_2.75rem_5.5rem)]"
        style={{ mask: AWNING_MASK, WebkitMask: AWNING_MASK }}
      />
      {/* soft glow + faint grid */}
      <div aria-hidden className="pointer-events-none absolute -end-24 top-10 -z-10 size-72 rounded-full bg-indigo-bright/40 blur-3xl" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:36px_36px]"
      />

      <div className={cn("flex flex-1 flex-col gap-6 px-6 pt-4 pb-6 lg:px-8", wide && "sm:flex-row sm:items-center sm:justify-between sm:gap-10")}>
        <div className={cn(wide && "sm:max-w-xl")}>
          <span className="eyebrow inline-flex items-center gap-2 text-sun">
            <span aria-hidden className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sun opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-sun" />
            </span>
            {t.common.newStore}
          </span>
          <h3 className={cn("mt-4 font-semibold leading-[0.95] tracking-[-0.03em]", wide ? "text-[clamp(2rem,4vw,3.4rem)]" : "text-h3")}>
            {t.common.comingSoon}
            <span className="text-sun">.</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-paper/70 lg:text-base">{t.common.newStoreBody}</p>
        </div>

        {/* hanging "opening soon" sign */}
        <div aria-hidden className={cn("relative mx-auto flex shrink-0 flex-col items-center", wide ? "sm:mx-0 sm:me-6" : "")}>
          <span className="block h-6 w-px bg-paper/50" />
          <span className="sign-swing relative -mt-1 grid min-w-36 place-items-center rounded-xl border-2 border-ink bg-paper px-5 py-3 text-center text-ink shadow-[0_14px_0_-6px_var(--color-sun)]">
            <span className="absolute -top-1.5 size-3 rounded-full border-2 border-ink bg-sun" />
            <span className="mt-1 font-serif text-sm italic text-ink-soft">BnB</span>
            <span className="text-lg font-bold tracking-[0.08em] uppercase">{t.common.openingSoon}</span>
          </span>
        </div>
      </div>

    </div>
  );
}

/** Genuine store / warehouse photos and videos from STORE_MEDIA. Renders nothing until media is added. */
export function StoreMediaGrid() {
  const { locale } = useI18n();
  if (!STORE_MEDIA.length) return null;

  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {STORE_MEDIA.map((m, i) => (
        <li key={m.src} className={cn("overflow-hidden rounded-[1.5rem] bg-card", i === 0 && "col-span-2 row-span-2")}>
          <figure className="relative size-full">
            {m.type === "video" ? (
              <video src={m.src} poster={m.poster} controls muted playsInline preload="none" className="size-full object-cover" />
            ) : (
              <img src={m.src} alt={m.caption[locale]} loading="lazy" className="aspect-[4/3] size-full object-cover" />
            )}
            <figcaption className="absolute start-3 bottom-3 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-medium backdrop-blur">
              {m.caption[locale]}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

/** Home page: "Find us across the Kingdom" — branches + real store / warehouse media. */
export function StoresSection() {
  const { t, l } = useI18n();
  const s = t.home.stores;
  return (
    <section aria-labelledby="stores-title" className="container-x py-24 lg:py-32">
      <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="eyebrow text-indigo">{s.eyebrow}</p>
          <SplitReveal as="h2" className="mt-5 text-h1 font-semibold">
            <span id="stores-title">
              <Accent parts={s.title} className="text-indigo" />
            </span>
          </SplitReveal>
          <p className="mt-6 max-w-2xl text-lead text-ink-soft">{s.body}</p>
        </div>
        <div className="flex flex-col items-start gap-2 lg:items-end">
          <Link href={l("/locations/")} className="group inline-flex items-center gap-2 border-b border-ink/30 pb-1 font-medium hover:border-ink">
            {s.all} <span className="rtl-flip transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <p className="text-sm text-ink-mute">
            {t.hours[0]} · <span dir="ltr">{SITE.tollFree.label}</span>
          </p>
        </div>
      </div>
      <BranchCards />
      {STORE_MEDIA.length > 0 && (
        <div className="mt-4 lg:mt-6">
          <StoreMediaGrid />
        </div>
      )}
    </section>
  );
}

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
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {BRANCHES.filter((b) => b.id !== exclude).map((b, i) => (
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
    </ul>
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

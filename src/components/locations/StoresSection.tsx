"use client";

import Link from "next/link";
import { BRANCHES, NEW_STORE, STORE_MEDIA, type Branch, type LocationId } from "@/data/locations";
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

/**
 * Branch cards. Riyadh HQ is featured large beside the new Dammam store; the other cities are listed by
 * name underneath. `exclude` drops one city (used on that city's own page).
 */
export function BranchCards({ exclude }: { exclude?: string }) {
  const shown = BRANCHES.filter((b) => b.id !== exclude);
  const hq = shown.find((b) => b.hq);
  const rest = shown.filter((b) => !b.hq);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {hq && (
        <li className="sm:col-span-2 lg:col-span-3">
          <Reveal className="h-full">
            <HqCard b={hq} />
          </Reveal>
        </li>
      )}
      <li className={cn("sm:col-span-2", hq ? "lg:col-span-3" : "lg:col-span-6")}>
        <Reveal delay={0.06} className="h-full">
          <NewStoreCard />
        </Reveal>
      </li>
      {rest.length > 0 && (
        <li className="sm:col-span-2 lg:col-span-6">
          <Reveal delay={0.12}>
            <AlsoIn ids={rest.map((b) => b.id)} />
          </Reveal>
        </li>
      )}
    </ul>
  );
}

function Contact({ b, className }: { b: Branch; className: string }) {
  const { t } = useI18n();
  return (
    <dl className={cn("space-y-1 text-sm", className)}>
      <div>
        <dt className="sr-only">{t.home.stores.call}</dt>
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
  );
}

/** Riyadh head office: the featured card. */
function HqCard({ b }: { b: Branch }) {
  const { t, l, locale } = useI18n();
  const s = t.home.stores;
  return (
    <div className="relative isolate flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.75rem] bg-indigo p-6 text-paper shadow-[0_30px_60px_-30px_rgb(43_49_148/.7)] lg:p-8">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-sun px-3 py-1.5 text-xs font-bold tracking-[0.12em] text-ink uppercase">
          <Pin />
          {t.common.headOffice}
        </span>
        <span className="text-xs text-paper/60">{t.locations.regions[b.id]}</span>
      </div>
      <h3 className="mt-8 text-h2 font-semibold">{t.cities[b.id]}</h3>
      {b.address && <p className="mt-2 text-sm text-paper/75">{b.address[locale]}</p>}
      <Contact b={b} className="mt-5 text-paper/80" />
      <div className="mt-auto flex flex-wrap gap-2 pt-8">
        <Link href={l(`/locations/${b.id}/`)} className="inline-flex min-h-10 items-center rounded-full bg-paper px-4 text-sm font-medium text-ink transition-colors hover:bg-sun">
          {s.details}
        </Link>
        <a
          href={b.mapLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-10 items-center rounded-full border border-paper/30 px-4 text-sm font-medium transition-colors hover:border-paper"
        >
          {s.directions}
        </a>
      </div>
    </div>
  );
}

/** The other cities we serve: names and regions only, no contact or directions. */
function AlsoIn({ ids }: { ids: LocationId[] }) {
  const { t } = useI18n();
  return (
    <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-line bg-card p-6 lg:p-8">
      {/* faint dotted "map" texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(var(--color-line)_1.2px,transparent_1.2px)] [background-size:18px_18px] [mask-image:linear-gradient(to_left,#000,transparent_70%)] rtl:[mask-image:linear-gradient(to_right,#000,transparent_70%)]"
      />
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="flex items-center gap-4 lg:col-span-4">
          <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-2xl bg-indigo text-paper">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4Z" />
              <path d="M9 4v13M15 6.5v13" />
            </svg>
          </span>
          <p className="text-xl font-semibold leading-tight tracking-[-0.02em] lg:text-2xl">{t.home.stores.alsoIn}</p>
        </div>
        <ul className={cn("grid gap-3 lg:col-span-8", ids.length >= 3 ? "sm:grid-cols-3" : ids.length === 2 ? "sm:grid-cols-2" : "")}>
          {ids.map((id) => (
            <li
              key={id}
              className="group flex items-center gap-3 rounded-2xl bg-paper-2/70 p-4 ring-1 ring-transparent transition-[background-color,box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-0.5 hover:bg-paper hover:ring-indigo/20"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo/10 text-indigo transition-colors duration-500 group-hover:bg-indigo group-hover:text-paper">
                <Pin />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-lg font-semibold tracking-[-0.02em]">{t.cities[id]}</span>
                <span className="block truncate text-xs text-ink-mute">{t.locations.regions[id]}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Striped shop awning with a scalloped edge (pure CSS). */
const AWNING_MASK =
  "radial-gradient(circle at 50% 0, #000 68%, transparent 70%) bottom / 2.75rem 1.4rem repeat-x, linear-gradient(#000 0 0) top / 100% calc(100% - 1.375rem) no-repeat";

/** New store: Zeal International Co. | BnB Group, Dammam — shopfront awning and a swinging sign. */
function NewStoreCard() {
  const { t } = useI18n();
  return (
    <div className="relative isolate flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.75rem] bg-indigo-deep text-paper shadow-[0_30px_60px_-30px_rgb(18_21_77/.6)]">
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

      <div className="flex flex-1 flex-col px-6 pt-4 pb-6 lg:px-8 lg:pb-8">
        <div className="flex items-start justify-between gap-4">
          <span className="eyebrow mt-2 inline-flex items-center gap-2 text-sun">
            <span aria-hidden className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sun opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-sun" />
            </span>
            {t.common.newStore}
          </span>
          {/* hanging sign */}
          <div aria-hidden className="-mt-4 flex shrink-0 flex-col items-center">
            <span className="block h-5 w-px bg-paper/50" />
            <span className="sign-swing relative -mt-1 grid min-w-28 place-items-center rounded-xl border-2 border-ink bg-paper px-4 py-2 text-center text-ink shadow-[0_12px_0_-6px_var(--color-sun)]">
              <span className="absolute -top-1.5 size-3 rounded-full border-2 border-ink bg-sun" />
              <span className="mt-0.5 font-serif text-xs italic text-ink-soft">BnB</span>
              <span className="text-sm font-bold tracking-[0.08em] uppercase">{t.common.newStoreSign}</span>
            </span>
          </div>
        </div>

        <h3 className="mt-6 text-h3 font-semibold leading-tight">{t.common.newStoreName}</h3>
        <p className="mt-3 inline-flex items-start gap-2 text-sm text-paper/80">
          <span className="mt-0.5 shrink-0 text-sun">
            <Pin />
          </span>
          {t.common.newStoreAddress}
        </p>
        <p className="mt-3 text-base leading-relaxed text-paper/70">{t.common.newStoreBody}</p>

        <div className="mt-auto flex flex-wrap gap-2 pt-8">
          <a
            href={NEW_STORE.mapLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-sun px-4 text-sm font-semibold text-ink transition-colors hover:bg-paper"
          >
            {t.home.stores.directions}
            <span aria-hidden className="rtl-flip">→</span>
          </a>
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

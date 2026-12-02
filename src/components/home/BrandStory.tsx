"use client";

import { useRef } from "react";
import { LIFESTYLE, SITE } from "@/data/site";
import { BRANCHES } from "@/data/locations";
import Link from "next/link";
import { Accent } from "@/components/ui/Accent";
import { useI18n } from "@/i18n/I18nProvider";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Button } from "@/components/ui/Button";

const YEARS = new Date().getFullYear() - SITE.founded;

/** Only figures already stated on the current site (founding year, HQ + branch cities). */
const FACTS = [
  { value: SITE.founded, from: 1990, suffix: "" },
  { value: YEARS, from: 0, suffix: "+" },
  { value: 1 + SITE.branches.length, from: 0, suffix: "" },
];

/** Brand introduction on full indigo: story + key facts and layered parallax photography (vision/mission/strength live on the About page). */
export function BrandStory() {
  const { t, l } = useI18n();
  const st = t.home.story;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const st = { trigger: ref.current, start: "top 65%", once: true };

      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((el) => {
        const d = Number(el.dataset.depth);
        gsap.fromTo(
          el,
          { yPercent: 12 * d },
          {
            yPercent: -12 * d,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      gsap.fromTo(
        ".story-mask",
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 1.6,
          ease: "expo.inOut",
          stagger: 0.15,
          scrollTrigger: st,
        },
      );
      gsap.from(".story-badge", {
        scale: 0,
        rotate: -90,
        duration: 1.4,
        delay: 0.9,
        ease: "back.out(1.6)",
        scrollTrigger: st,
      });
      gsap.from(".story-fade", {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        delay: 0.3,
        scrollTrigger: st,
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const obj = { n: Number(el.dataset.from) };
        gsap.to(obj, {
          n: to,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.n));
          },
        });
      });
    },
    { scope: ref },
  );

  const cities = BRANCHES.map((b) => ({ id: b.id, name: t.cities[b.id], hq: b.hq }));

  return (
    <section
      ref={ref}
      aria-labelledby="story-title"
      className="grain relative overflow-hidden bg-indigo py-24 text-paper lg:py-36"
    >
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -end-40 size-[40rem] rounded-full bg-indigo-bright/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-60 -start-40 size-[36rem] rounded-full bg-indigo-deep/70 blur-3xl"
      />
      {/* faint oversized year as a backdrop */}
      <p
        aria-hidden
        className="pointer-events-none absolute top-10 -start-6 font-semibold leading-none tracking-[-0.06em] text-paper/[0.04] select-none text-[clamp(8rem,26vw,24rem)]"
      >
        {SITE.founded}
      </p>

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow story-fade inline-flex items-center gap-3 text-sun">
            <span className="h-px w-8 bg-sun" />
            {st.eyebrow}
          </p>
          <SplitReveal as="h2" className="mt-6 text-h1 font-semibold">
            <span id="story-title">
              <Accent parts={st.title} className="text-sun" />
            </span>
          </SplitReveal>
          <p className="story-fade mt-8 max-w-xl text-lead text-paper/80">
            {t.copy.aboutIntroShort}
          </p>

          {/* where we are */}
          <ul
            className="story-fade mt-8 flex flex-wrap gap-2"
            aria-label={t.common.ourLocations}
          >
            {cities.map((c) => (
              <li key={c.id}>
                <Link
                href={l(`/locations/${c.id}/`)}
                className={
                  c.hq
                    ? "inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-sm font-medium text-ink"
                    : "inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-4 py-2 text-sm text-paper/85 backdrop-blur-sm transition-colors duration-300 hover:border-sun/60 hover:text-paper"
                }
              >
                <svg
                  viewBox="0 0 16 16"
                  className="size-3.5"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M8 1a5 5 0 0 0-5 5c0 3.6 5 9 5 9s5-5.4 5-9a5 5 0 0 0-5-5Zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
                </svg>
                {c.name}
                {c.hq && (
                  <span className="text-[0.65rem] font-semibold tracking-[0.14em] uppercase opacity-70">
                    {t.common.hq}
                  </span>
                )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="story-fade mt-10">
            <Button href={l("/aboutus/")} variant="light">
              {st.cta}
            </Button>
          </div>

          {/* key facts */}
          <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-paper/15 pt-8 sm:gap-8">
            {FACTS.map((f, i) => (
              <div key={i} className="story-fade flex flex-col-reverse">
                <dt className="mt-3 text-xs leading-snug text-paper/60 sm:text-sm">
                  {st.facts[i]}
                </dt>
                <dd dir="ltr" className="text-[clamp(2rem,4.5vw,3.5rem)] leading-none font-semibold text-start rtl:text-end tracking-[-0.04em] tabular-nums">
                  <span data-count={f.value} data-from={f.from}>
                    {f.value}
                  </span>
                  <span className="text-sun">{f.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* layered photography */}
        <div className="relative min-h-[30rem] sm:min-h-[38rem] lg:col-span-6 lg:min-h-[44rem]">
          <figure
            data-depth="0.6"
            className="story-mask group absolute top-0 end-0 w-[72%] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-paper/10"
          >
            <img
              src={LIFESTYLE.artDesk}
              alt={st.photoAlts[0]}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
            />
          </figure>
          <figure
            data-depth="1.4"
            className="story-mask group absolute bottom-10 start-0 w-[52%] overflow-hidden rounded-[1.5rem] shadow-2xl ring-1 ring-paper/10"
          >
            <img
              src={LIFESTYLE.celloPens}
              alt={st.photoAlts[1]}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
            />
          </figure>
          <figure
            data-depth="2.2"
            className="story-mask group absolute end-[8%] bottom-0 w-[38%] overflow-hidden rounded-[1.25rem] shadow-2xl ring-4 ring-indigo"
          >
            <img
              src={LIFESTYLE.oilPastels}
              alt={st.photoAlts[2]}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
            />
          </figure>

          {/* rotating "since" badge */}
          <div
            data-depth="1"
            className="absolute top-[38%] start-[6%] z-10 sm:top-[34%]"
          >
            <div className="story-badge relative grid size-28 place-items-center rounded-full bg-sun text-ink shadow-xl sm:size-36">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 size-full animate-[spin_18s_linear_infinite]"
                aria-hidden
              >
                <defs>
                  <path
                    id="badge-circle"
                    d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"
                  />
                </defs>
                <text className="fill-current text-[9.5px] font-semibold tracking-[0.2em] uppercase">
                  <textPath href="#badge-circle">
                    {st.badge(SITE.founded)}
                  </textPath>
                </text>
              </svg>
              <span className="serif-accent text-2xl sm:text-3xl">
                {SITE.founded}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

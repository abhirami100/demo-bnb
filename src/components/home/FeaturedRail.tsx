"use client";

import { useRef, useState } from "react";
import { FEATURED } from "@/data/collections";
import { collectionName, itemLabelT } from "@/data/localized";
import { Accent } from "@/components/ui/Accent";
import { useI18n } from "@/i18n/I18nProvider";
import { ProductImage } from "@/components/ui/ProductImage";
import { Lightbox } from "@/components/ui/Lightbox";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

// Phones: cards are capped by the viewport height too, so heading + card fit inside the pinned screen.
const SIZES = [
  "w-[min(72vw,30svh)] sm:w-[min(44vw,40svh)] lg:w-[min(28vw,50vh)]",
  "w-[min(66vw,27svh)] sm:w-[min(40vw,36svh)] lg:w-[min(24vw,43vh)]",
];
const OFFSETS = ["lg:mt-0", "lg:mt-[12vh]", "lg:-mt-[2vh]", "lg:mt-[8vh]"];

/** Featured products: horizontal gallery driven by vertical scroll (section pins while the rail slides) on every screen size. */
export function FeaturedRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const { t } = useI18n();
  const tx = t.home.featured;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023.98px)" }, () => {
        const el = track.current!;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            // Lenis already smooths the scroll; a second scrub lag made the rail keep sliding
            // after the pin released (and anticipatePin jolts under smooth scroll).
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(bar.current, { scaleX: self.progress });
              if (counter.current) {
                const n = Math.min(FEATURED.length, 1 + Math.floor(self.progress * FEATURED.length));
                counter.current.textContent = String(n).padStart(2, "0");
              }
            },
          },
        });
        // Each card counter-rotates slightly as it travels — subtle depth.
        gsap.utils.toArray<HTMLElement>(".rail-img").forEach((img) => {
          gsap.fromTo(
            img,
            { rotate: -4, scale: 0.92 },
            {
              rotate: 4,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <>
      {/* dir="ltr": in RTL the over-wide flex track would be right-aligned and the negative-x tween would push it off-screen. */}
      <section
        ref={section}
        dir="ltr"
        aria-labelledby="featured-title"
        className="grain relative flex h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-6 bg-ink text-paper lg:flex-row lg:items-center lg:justify-start lg:py-0"
      >
        {/* ambient glow + faint grid */}
        <div aria-hidden className="pointer-events-none absolute -top-48 -left-40 size-[42rem] rounded-full bg-indigo/40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-40 -bottom-56 size-[34rem] rounded-full bg-indigo-bright/20 blur-3xl" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]"
        />
        {/* Mobile/tablet: heading sits above the pinned rail (visual copy of the desktop intro below). */}
        <div aria-hidden className="container-x relative mb-6 shrink-0 sm:mb-10 lg:hidden">
          <p className="eyebrow inline-flex items-center gap-3 text-sun">
            <span className="h-px w-8 bg-sun" />
            {tx.eyebrow}
          </p>
          <p className="mt-4 text-h1 font-semibold">
            <Accent parts={tx.title} className="text-sun" />
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/70 sm:mt-6 sm:text-base [@media(max-height:720px)]:hidden">{tx.body}</p>
        </div>
        {/* The rail always runs left → right (the scroll-driven translate assumes it); copy inside keeps the page direction. */}
        <div
          ref={track}
          dir="ltr"
          className="relative flex shrink-0 items-center gap-5 px-4 will-change-transform sm:px-8 lg:gap-8 lg:pr-[10vw] lg:pl-[clamp(1rem,4vw,3.5rem)]"
        >
          <div
            dir={t.locale === "ar" ? "rtl" : "ltr"}
            className="sr-only lg:not-sr-only lg:w-[32vw] lg:shrink-0 lg:pe-10"
          >
            <p className="eyebrow inline-flex items-center gap-3 text-sun">
              <span className="h-px w-8 bg-sun" />
              {tx.eyebrow}
            </p>
            <h2 id="featured-title" className="mt-5 text-h1 font-semibold">
              <Accent parts={tx.title} className="text-sun" />
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-paper/70">{tx.body}</p>
            <div className="mt-10 hidden items-center gap-4 lg:flex">
              <span className="grid size-12 place-items-center rounded-full border border-paper/20">
                <svg viewBox="0 0 24 24" className="rtl-flip size-4 animate-[nudge_1.8s_ease-in-out_infinite]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </span>
              <span className="text-sm text-paper/55">{tx.keepScrolling}</span>
            </div>
          </div>
          {FEATURED.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOpen(i)}
              dir={t.locale === "ar" ? "rtl" : "ltr"}
              className={cn(
                "group shrink-0 text-start",
                SIZES[i % SIZES.length],
                OFFSETS[i % OFFSETS.length],
              )}
            >
              <span className="rail-img block">
                <span className="relative block overflow-hidden rounded-[1.75rem] bg-white text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] ring-1 ring-paper/10 transition-[translate,box-shadow] duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:shadow-[0_50px_90px_-35px_rgba(43,49,148,0.75)] group-focus-visible:ring-2 group-focus-visible:ring-sun">
                  {/* top meta */}
                  <span className="absolute inset-x-5 top-5 z-10 flex items-center justify-between gap-3">
                    <span className="truncate rounded-full bg-ink/[0.06] px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.14em] text-ink/70 uppercase">
                      {collectionName(t, item.collection)}
                    </span>
                    <span className="text-xs font-medium text-ink/35 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  {/* product */}
                  <span className="relative block aspect-[4/5] bg-[radial-gradient(circle_at_50%_55%,#fff_0%,#fff_45%,var(--color-paper)_100%)] px-6 pt-14 pb-5 lg:px-8 lg:pt-16 lg:pb-6">
                    <ProductImage
                      item={item}
                      className="size-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.06]"
                      sizes="(min-width:1024px) 30vw, 70vw"
                    />
                  </span>
                  {/* footer */}
                  <span className="flex items-center justify-between gap-4 border-t border-ink/[0.07] px-5 py-4">
                    <span className="line-clamp-1 font-medium tracking-[-0.01em]">{itemLabelT(t, item)}</span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition-[background-color,rotate] duration-500 ease-out-expo group-hover:-rotate-45 group-hover:bg-indigo">
                      <svg viewBox="0 0 24 24" className="rtl-flip size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 12h14m-5-5 5 5-5 5" />
                      </svg>
                    </span>
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>

        {/* scroll progress: in the flow below the cards on mobile (so it can never overlap them), pinned to the bottom on desktop */}
        <div aria-hidden className="relative ms-4 me-24 mt-8 flex shrink-0 items-center gap-6 sm:ms-8 lg:absolute lg:inset-x-[clamp(1rem,4vw,3.5rem)] lg:bottom-10 lg:m-0">
          <span className="text-sm font-medium tabular-nums text-paper">
            <span ref={counter}>01</span>
            <span className="text-paper/40"> / {String(FEATURED.length).padStart(2, "0")}</span>
          </span>
          <span className="relative h-px flex-1 bg-paper/15">
            <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-sun" />
          </span>
        </div>
      </section>
      <Lightbox items={FEATURED} index={open} onChange={setOpen} />
    </>
  );
}

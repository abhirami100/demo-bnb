"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";
import { usePromo, type Promo, type PromoTheme } from "./usePromo";

const THEMES: Record<PromoTheme, { card: string; badge: string; button: string; blob: string }> = {
  sun: { card: "bg-sun text-ink", badge: "bg-ink text-paper", button: "bg-ink text-paper hover:bg-indigo", blob: "bg-white/50" },
  indigo: { card: "bg-indigo text-paper", badge: "bg-sun text-ink", button: "bg-paper text-ink hover:bg-sun", blob: "bg-indigo-bright/60" },
  marker: { card: "bg-marker text-paper", badge: "bg-paper text-ink", button: "bg-ink text-paper hover:bg-indigo-deep", blob: "bg-sun/40" },
};

function PromoLink({ promo, className, children }: { promo: Promo; className?: string; children: ReactNode }) {
  return promo.external ? (
    <a href={promo.href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={promo.href} className={className}>
      {children}
    </Link>
  );
}

const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={cn("rtl-flip size-3.5", className)} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);

/** Prominent homepage promotion (current offers, seasonal campaigns, new arrivals) driven by /promo.json. */
export function PromoBanner() {
  const { locale, t } = useI18n();
  const promo = usePromo(locale);
  return (
    <AnimatePresence>
      {promo && (
        <motion.section
          key={promo.id}
          aria-label={t.promo.label}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="container-x pt-10 pb-6 lg:pt-14"
        >
          <div className={cn("relative isolate overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]", THEMES[promo.theme].card)}>
            <div aria-hidden className={cn("absolute -end-24 -top-24 -z-10 size-96 rounded-full blur-3xl", THEMES[promo.theme].blob)} />
            <div className="grid items-center gap-6 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
              <div className="lg:col-span-7">
                <span className={cn("eyebrow inline-flex items-center gap-2 rounded-full px-3.5 py-1.5", THEMES[promo.theme].badge)}>
                  <span className="size-1.5 animate-pulse rounded-full bg-current" />
                  {promo.badge}
                </span>
                <h2 className="mt-6 text-h2 font-semibold text-balance">{promo.title}</h2>
                <p className="mt-4 max-w-xl text-lead opacity-80">{promo.body}</p>
                <PromoLink
                  promo={promo}
                  className={cn(
                    "group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full py-2 ps-6 pe-2.5 font-medium transition-colors duration-500",
                    THEMES[promo.theme].button,
                  )}
                >
                  {promo.cta}
                  <span className="grid size-8 place-items-center rounded-full bg-current/15">
                    <Arrow />
                  </span>
                </PromoLink>
              </div>
              {promo.image && (
                <div className="lg:col-span-5">
                  <motion.img
                    src={promo.image}
                    alt=""
                    initial={{ rotate: -6, scale: 0.9 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    className="mx-auto max-h-80 w-auto drop-shadow-[0_30px_30px_rgb(18_21_77/0.25)]"
                  />
                </div>
              )}
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

/** Small "current offer" link above the hero headline, so the promotion is visible above the fold. */
export function PromoPill() {
  const { locale, t } = useI18n();
  const promo = usePromo(locale);
  if (!promo) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="mb-8 lg:mb-12">
      <PromoLink
        promo={promo}
        className="group inline-flex max-w-full items-center gap-3 rounded-full border border-ink/10 bg-card/80 py-1.5 ps-1.5 pe-4 text-sm backdrop-blur transition-colors hover:border-ink/30"
      >
        <span className="shrink-0 rounded-full bg-marker px-2.5 py-1 text-xs font-semibold text-paper">{t.promo.label}</span>
        <span className="truncate font-medium">{promo.pill ?? promo.title}</span>
        <Arrow className="shrink-0" />
      </PromoLink>
    </motion.div>
  );
}

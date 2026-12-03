"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { MAIN_NAV, SITE } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { useLenis } from "@/components/providers/SmoothScroll";
import { Header2 } from "@/components/home2/Header2";
import { useI18n } from "@/i18n/I18nProvider";
import { stripLocale, switchLocalePath } from "@/i18n/config";

/** Kept in the mobile menu and footer, but left out of the desktop menu bar (client request). */
const DESKTOP_HIDDEN = new Set<string>(["locations"]);

const isActive = (pathname: string, href: string) => {
  const p = stripLocale(pathname);
  return href === "/" ? p === "/" : p.startsWith(href.replace(/\/$/, ""));
};

function RollText({ children }: { children: string }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{children}</span>
      <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
        {children}
      </span>
    </span>
  );
}

/** Picks the header that matches the page design: the hidden home-2 variant has its own. */
export function Header() {
  const pathname = usePathname();
  return pathname?.startsWith("/home-2") ? <Header2 /> : <ClassicHeader />;
}

/** EN ⇄ AR switch: same page in the other language (a full load, since each language has its own root layout). */
export function LanguageSwitch({ className, tone = "ink" }: { className?: string; tone?: "ink" | "paper" }) {
  const pathname = usePathname() ?? "/";
  const { t, locale } = useI18n();
  const other = locale === "en" ? "ar" : "en";
  return (
    <a
      href={switchLocalePath(pathname, other)}
      hrefLang={other}
      lang={other}
      aria-label={t.common.switchAria}
      className={cn(
        "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors duration-300",
        tone === "ink" ? "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper" : "border-paper/25 text-paper hover:bg-paper hover:text-ink",
        className,
      )}
    >
      <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
        <circle cx="8" cy="8" r="6.3" />
        <path d="M1.7 8h12.6M8 1.7c1.8 1.9 2.6 4 2.6 6.3S9.8 12.4 8 14.3C6.2 12.4 5.4 10.3 5.4 8S6.2 3.6 8 1.7Z" />
      </svg>
      {t.common.switchLabel}
    </a>
  );
}

function ClassicHeader() {
  const pathname = usePathname() ?? "/";
  const lenis = useLenis();
  const { t, l, rtl } = useI18n();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev && !open);
  });

  // Expose header visibility so sticky sub-bars (gallery filters) can slide up with it.
  useEffect(() => {
    document.documentElement.style.setProperty("--header-h", hidden ? "0px" : "");
  }, [hidden]);

  // Close the menu on navigation; lock scrolling while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  // The menu grows out of the toggle button (end side: right in LTR, left in RTL).
  const origin = rtl ? "3rem 2.25rem" : "calc(100% - 3rem) 2.25rem";

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "transition-[background-color,box-shadow,backdrop-filter] duration-500",
            scrolled && !open ? "bg-paper/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "bg-transparent",
          )}
        >
          <div className="container-x flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
            <Logo tone={open ? "paper" : "ink"} />
            <nav aria-label={t.common.primaryNav} className="hidden xl:block">
              <ul className="flex items-center gap-0.5 rounded-full border border-line bg-card/60 p-1 backdrop-blur">
                {MAIN_NAV.filter((item) => !DESKTOP_HIDDEN.has(item.key)).map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href} className="relative">
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-ink"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <Link
                        href={l(item.href)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group relative z-10 block rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300",
                          active ? "text-paper" : "text-ink/75 hover:text-ink",
                        )}
                      >
                        <RollText>{t.nav[item.key]}</RollText>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={SITE.tollFree.href}
                dir="ltr"
                className="group hidden items-center gap-2 text-sm font-medium text-ink/80 transition-colors hover:text-ink 2xl:inline-flex"
              >
                <span className="eyebrow rounded-full bg-indigo px-2 py-1 text-[0.6rem] text-paper">{t.common.tollFree}</span>
                {SITE.tollFree.label}
              </a>
              <LanguageSwitch tone={open ? "paper" : "ink"} />
              <Link
                href={l("/request-quote/")}
                className="hidden rounded-full bg-indigo px-5 py-2.5 text-sm font-medium whitespace-nowrap text-paper transition-colors duration-300 hover:bg-ink md:inline-block"
              >
                {t.common.wholesaleQuoteShort}
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? t.common.menuClose : t.common.menuOpen}
                className="relative z-[60] grid size-12 place-items-center rounded-full bg-ink text-paper xl:hidden"
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-out-expo",
                      open ? "top-1/2 rotate-45" : "top-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-out-expo",
                      open ? "top-1/2 -rotate-45" : "top-full",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.common.menu}
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-indigo-deep text-paper xl:hidden"
            initial={{ clipPath: `circle(0% at ${origin})` }}
            animate={{ clipPath: `circle(150% at ${origin})` }}
            exit={{ clipPath: `circle(0% at ${origin})` }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label={t.common.mobileNav} className="container-x flex flex-1 flex-col justify-center pt-24 pb-6">
              <ul className="space-y-0.5">
                {MAIN_NAV.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.05 }}
                    >
                      <Link
                        href={l(item.href)}
                        className={cn(
                          "flex items-baseline gap-4 py-1 text-[clamp(2rem,9vw,3.5rem)] leading-[1.15] font-medium tracking-[-0.04em]",
                          isActive(pathname, item.href) ? "text-sun" : "text-paper",
                        )}
                      >
                        <span className="text-xs tabular-nums opacity-50">0{i + 1}</span>
                        {t.nav[item.key]}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.55 } }} exit={{ opacity: 0 }} className="mt-8">
                <Link
                  href={l("/request-quote/")}
                  className="inline-flex min-h-12 items-center rounded-full bg-sun px-6 font-medium text-ink"
                >
                  {t.common.wholesaleQuote}
                </Link>
              </motion.div>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
              className="container-x grid grid-cols-2 gap-4 border-t border-paper/15 py-6 text-sm"
            >
              <a href={SITE.tollFree.href} className="min-h-11">
                <span className="eyebrow block text-[0.6rem] opacity-60">{t.common.tollFree}</span>
                <span dir="ltr">{SITE.tollFree.label}</span>
              </a>
              <a href={`mailto:${SITE.email}`} className="min-h-11">
                <span className="eyebrow block text-[0.6rem] opacity-60">{t.common.email}</span>
                {SITE.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

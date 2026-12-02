"use client";

import Link from "next/link";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { Footer2 } from "@/components/home2/Footer2";
import { Logo } from "@/components/ui/Logo";
import { useLenis } from "@/components/providers/SmoothScroll";
import { MAIN_NAV, SITE } from "@/data/site";
import { BRANCHES } from "@/data/locations";
import { useI18n } from "@/i18n/I18nProvider";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useFitText } from "@/hooks/useFitText";

/** Picks the footer that matches the page design: home-2 has its own. */
export function Footer() {
  const pathname = usePathname();
  return pathname?.startsWith("/home-2") ? <Footer2 /> : <ClassicFooter />;
}

const ACTION_ICONS = [
  {
    href: SITE.whatsapp,
    external: true,
    icon: <path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3l-4.5 1.5Zm5-12c0 4 3 7 7 7l1.5-1.5-2.5-1.5-1 1c-1.2-.4-2.6-1.8-3-3l1-1L10 7 8.5 8.5Z" />,
  },
  {
    href: SITE.phone.href,
    external: false,
    icon: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  },
  {
    href: `mailto:${SITE.email}`,
    external: false,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
];

/** Modern footer: contact action tiles, compact link columns, oversized wordmark and a cursor-following glow. */
function ClassicFooter() {
  const ref = useRef<HTMLElement>(null);
  const word = useRef<HTMLDivElement>(null);
  useFitText(word);
  const lenis = useLenis();
  const { t, l } = useI18n();
  const ACTIONS = [
    { ...ACTION_ICONS[0], label: t.common.whatsapp, value: t.common.chatWithTeam, ltr: false },
    { ...ACTION_ICONS[1], label: t.common.callUs, value: SITE.phone.label, ltr: true },
    { ...ACTION_ICONS[2], label: t.common.email, value: SITE.email, ltr: false },
  ];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".footer-in", {
        y: 40,
        autoAlpha: 0,
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });
      gsap.from(word.current!.children, {
        yPercent: 100,
        stagger: 0.04,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: word.current, start: "top 95%", once: true },
      });
    },
    { scope: ref },
  );

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const toTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer
      ref={ref}
      onPointerMove={onMove}
      className="grain relative overflow-hidden bg-indigo-deep text-paper [--mx:70%] [--my:20%]"
    >
      {/* soft glow that follows the cursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(36rem circle at var(--mx) var(--my), rgb(61 68 201 / .35), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-indigo-bright/30 blur-3xl"
      />

      <div className="container-x relative pt-16 pb-8 lg:pt-24">
        {/* contact actions */}
        <div className="grid gap-3 sm:grid-cols-3 lg:gap-4">
          {ACTIONS.map((a) => (
            <a
              key={a.label}
              href={a.href}
              target={a.external ? "_blank" : undefined}
              rel={a.external ? "noreferrer" : undefined}
              className="footer-in group flex items-center gap-4 rounded-2xl border border-paper/10 bg-paper/[0.04] p-5 backdrop-blur-sm transition-[border-color,background-color,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-sun/40 hover:bg-paper/[0.08] lg:p-6"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sun/15 text-sun transition-colors duration-500 group-hover:bg-sun group-hover:text-ink">
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {a.icon}
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="eyebrow block text-paper/50">{a.label}</span>
                <span dir={a.ltr ? "ltr" : undefined} className={a.ltr ? "mt-1 block truncate font-medium rtl:text-right" : "mt-1 block truncate font-medium"}>
                  {a.value}
                </span>
              </span>
              <svg
                viewBox="0 0 16 16"
                className="rtl-flip size-4 shrink-0 text-paper/40 transition-all duration-500 ease-out-expo group-hover:rotate-[-45deg] group-hover:text-sun rtl:group-hover:rotate-45"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden
              >
                <path d="M2 8h12M9 3l5 5-5 5" />
              </svg>
            </a>
          ))}
        </div>

        <div className="mt-16 grid gap-12 border-t border-paper/10 pt-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="footer-in lg:col-span-5">
            <Logo tone="paper" className="[&>span]:block" />
            <p className="mt-6 max-w-md leading-relaxed text-paper/65">{t.copy.footerIntro}</p>
            <div className="mt-8 max-w-md rounded-2xl border border-sun/30 bg-sun/[0.06] p-5">
              <p className="font-medium">{t.footer.wholesaleTitle}</p>
              <p className="mt-1 text-sm text-paper/60">{t.footer.wholesaleBody}</p>
              <Link
                href={l("/wholesale/#quote")}
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-sun px-5 text-sm font-medium text-ink transition-colors hover:bg-paper"
              >
                {t.common.wholesaleQuote}
              </Link>
            </div>
          </div>

          <nav aria-label={t.common.footerNav} className="footer-in lg:col-span-3">
            <p className="eyebrow text-paper/45">{t.common.explore}</p>
            <ul className="mt-5 space-y-3">
              {MAIN_NAV.map((n) => (
                <li key={n.href}>
                  <Link href={l(n.href)} className="group inline-flex items-center text-paper/80 transition-colors hover:text-paper">
                    <span className="h-px w-0 bg-sun transition-all duration-500 ease-out-expo group-hover:me-2 group-hover:w-4" />
                    {t.nav[n.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-in md:col-span-2 lg:col-span-4">
            <p className="eyebrow text-paper/45">{t.common.visitUs}</p>
            <ul className="mt-5 space-y-2 text-paper/80">
              {t.hours.map((h) => (
                <li key={h}>{h}</li>
              ))}
              <li>
                <a href={SITE.tollFree.href} className="transition-colors hover:text-sun">
                  <span dir="ltr">{SITE.tollFree.label}</span> <span className="text-paper/45">· {t.common.tollFreeSuffix}</span>
                </a>
              </li>
            </ul>
            <p className="eyebrow mt-8 text-paper/45">{t.footer.branchesTitle}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.common.ourLocations}>
              {BRANCHES.map((b) => (
                <li key={b.id}>
                  <Link
                    href={l(`/locations/${b.id}/`)}
                    className={
                      b.hq
                        ? "inline-block rounded-full bg-sun px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-paper"
                        : "inline-block rounded-full border border-paper/15 px-3.5 py-1.5 text-xs text-paper/75 transition-colors hover:border-sun/60 hover:text-paper"
                    }
                  >
                    {t.cities[b.id]}
                    {b.hq && <span className="ms-1.5 opacity-60">{t.common.hq}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          ref={word}
          aria-hidden
          dir="ltr"
          className="mt-16 flex justify-center overflow-hidden whitespace-nowrap text-[clamp(3.5rem,17vw,19rem)] leading-[0.9] font-semibold tracking-[-0.06em] select-none"
        >
          {"BnB Group".split("").map((ch, i) => (
            <span
              key={i}
              className={
                ch === " "
                  ? "w-[0.25em]"
                  : "bg-gradient-to-b from-paper to-paper/30 bg-clip-text pt-[0.04em] pr-[0.06em] -mr-[0.06em] pb-[0.16em] text-transparent"
              }
            >
              {ch === " " ? " " : ch}
            </span>
          ))}
        </div>

        {/* Extra bottom room on phones so the floating WhatsApp button doesn't cover "Back to top". */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-6 pb-16 text-sm text-paper/50 sm:flex-row sm:items-center sm:pb-0">
          <p>
            © {year} BnB Group · {t.copy.legalName}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-paper"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
              </svg>
              LinkedIn
            </a>
            <Link href={l("/privacy-policy/")} className="transition-colors hover:text-paper">
              {t.common.privacy}
            </Link>
            <button
              type="button"
              onClick={toTop}
              className="group inline-flex items-center gap-2 rounded-full border border-paper/15 py-1.5 pe-1.5 ps-4 text-paper/75 transition-colors hover:border-sun/50 hover:text-paper"
            >
              {t.common.backToTop}
              <span className="grid size-7 place-items-center rounded-full bg-paper/10 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M8 14V2M3 7l5-5 5 5" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { useLenis } from "@/components/providers/SmoothScroll";
import { NEW_STORE } from "@/data/locations";

/** Grand-opening flyer for the new Dammam store. */
const IMAGE = "/brand-assets/new-store.jpeg";
const DIRECTIONS = NEW_STORE.mapLink;
/** The popup stops showing after this moment (end of 20 Dec, Riyadh time). Change or remove to extend. */
const SHOW_UNTIL = new Date("2026-12-21T00:00:00+03:00");
/** Shown once per browser session, so it doesn't reappear on every page. */
const SEEN_KEY = "bnb-store-popup-seen";

export function StorePopup() {
  const { t } = useI18n();
  const sp = t.storePopup;
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (Date.now() >= SHOW_UNTIL.getTime()) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* storage blocked: still show it */
    }
    // Let the hero intro play first.
    const id = window.setTimeout(() => setOpen(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const last = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const nodes = document.querySelectorAll<HTMLElement>("#store-popup button, #store-popup a");
        const first = nodes[0];
        const lastNode = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          lastNode.focus();
        } else if (!e.shiftKey && document.activeElement === lastNode) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.documentElement.style.overflow = "";
      last?.focus?.();
    };
  }, [open, lenis, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="store-popup"
          role="dialog"
          aria-modal="true"
          aria-label={sp.label}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={close}
          data-lenis-prevent
        >
          <motion.div
            className="relative w-full max-w-[min(34rem,calc((100svh-7rem)*0.8))]"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={IMAGE}
              alt={sp.alt}
              width={1080}
              height={1350}
              className="block h-auto w-full rounded-2xl shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)]"
            />
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label={sp.close}
              className="absolute -top-3 -end-3 grid size-11 place-items-center rounded-full bg-paper text-ink shadow-lg transition-colors hover:bg-marker hover:text-paper"
            >
              <svg viewBox="0 0 16 16" aria-hidden className="size-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
            <div className="mt-3 flex justify-center">
              <a
                href={DIRECTIONS}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-sun"
              >
                <svg viewBox="0 0 16 16" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                  <path d="M8 14.5s4.5-4.2 4.5-7.7a4.5 4.5 0 0 0-9 0c0 3.5 4.5 7.7 4.5 7.7Z" />
                  <circle cx="8" cy="6.8" r="1.6" />
                </svg>
                {sp.directions}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

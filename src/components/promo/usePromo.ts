"use client";

import { useEffect, useState } from "react";
import { localize, type Locale } from "@/i18n/config";

export type PromoTheme = "sun" | "indigo" | "marker";

interface PromoText {
  badge: string;
  title: string;
  body: string;
  cta: string;
  pill?: string;
}

interface PromoFile {
  enabled: boolean;
  id: string;
  startsAt?: string;
  endsAt?: string;
  theme?: PromoTheme;
  image?: string;
  href: string;
  en: PromoText;
  ar: PromoText;
}

export type Promo = PromoText & { id: string; theme: PromoTheme; image?: string; href: string; external: boolean };

/** Fetched once per page load and shared by the hero pill and the banner. */
let request: Promise<PromoFile | null> | null = null;
function load() {
  if (!request) {
    request = fetch("/promo.json", { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<PromoFile>) : null))
      .catch(() => null);
  }
  return request;
}

function isActive(p: PromoFile, now = new Date()) {
  if (!p.enabled) return false;
  const day = now.toISOString().slice(0, 10);
  if (p.startsAt && day < p.startsAt) return false;
  if (p.endsAt && day > p.endsAt) return false;
  return true;
}

/**
 * The current homepage promotion from `/public/promo.json` (editable on the server without a rebuild).
 * Returns null while loading, when disabled, outside its dates, or if the file is missing/invalid.
 */
export function usePromo(locale: Locale): Promo | null {
  const [promo, setPromo] = useState<Promo | null>(null);
  useEffect(() => {
    let alive = true;
    load().then((p) => {
      if (!alive || !p || !isActive(p)) return;
      const text = p[locale] ?? p.en;
      if (!text?.title || !p.href) return;
      const external = /^https?:/.test(p.href);
      setPromo({
        ...text,
        id: p.id,
        theme: p.theme ?? "sun",
        image: p.image,
        href: external ? p.href : localize(locale, p.href),
        external,
      });
    });
    return () => {
      alive = false;
    };
  }, [locale]);
  return promo;
}

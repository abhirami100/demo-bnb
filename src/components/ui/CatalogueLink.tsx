"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";

/** Set at build time by next.config.ts — empty while public/catalogue/bnb-group-catalogue.pdf is missing. */
export const CATALOGUE_URL = process.env.NEXT_PUBLIC_CATALOGUE_URL ?? "";

/**
 * "Download Catalogue" button. Renders nothing until the catalogue PDF is published, so no page ever
 * links to a missing file. `tone="dark"` is for indigo/ink backgrounds.
 */
export function CatalogueLink({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const { t } = useI18n();
  if (!CATALOGUE_URL) return null;
  return (
    <a
      href={CATALOGUE_URL}
      download
      className={cn(
        "group inline-flex min-h-12 items-center gap-3 rounded-full border py-2 pe-6 ps-2.5 text-[0.95rem] font-medium tracking-[-0.01em] transition-colors duration-500 ease-out-expo",
        tone === "dark"
          ? "border-paper/25 text-paper hover:border-sun hover:text-sun"
          : "border-ink/25 text-ink hover:border-indigo hover:text-indigo",
        className,
      )}
    >
      <span aria-hidden className="grid size-7 place-items-center rounded-full bg-current/10">
        <svg viewBox="0 0 16 16" className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 2v9M4 7l4 4 4-4M2.5 14h11" />
        </svg>
      </span>
      {t.common.downloadCatalogue}
      <span className="text-xs opacity-60">PDF</span>
    </a>
  );
}

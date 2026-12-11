"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";

/** Set at build time by next.config.ts — empty while public/catalogue/bnb-group-catalogue.pdf is missing. */
export const CATALOGUE_URL = process.env.NEXT_PUBLIC_CATALOGUE_URL ?? "";

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2v9M4 7l4 4 4-4M2.5 14h11" />
    </svg>
  );
}

/**
 * "Download Catalogue" link. Renders nothing until the catalogue PDF is published, so no page ever
 * links to a missing file.
 * - `variant="button"` (default): pill matching the site's outline Button, download icon in a circle.
 * - `variant="inline"`: underlined text link matching the hero's "Request a quotation".
 * - `tone="dark"` is for indigo/ink backgrounds.
 */
export function CatalogueLink({
  className,
  tone = "light",
  variant = "button",
}: {
  className?: string;
  tone?: "light" | "dark";
  variant?: "button" | "inline";
}) {
  const { t } = useI18n();
  if (!CATALOGUE_URL) return null;
  const dark = tone === "dark";

  if (variant === "inline") {
    return (
      <a
        href={CATALOGUE_URL}
        download
        className={cn(
          "group inline-flex items-center gap-1.5 border-b-2 border-marker pb-0.5 text-[0.95rem] font-semibold transition-colors",
          dark ? "text-paper hover:text-sun" : "text-ink hover:text-indigo",
          className,
        )}
      >
        {t.common.downloadCatalogue}
        <DownloadIcon className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" />
      </a>
    );
  }

  return (
    <a
      href={CATALOGUE_URL}
      download
      className={cn(
        "group inline-flex min-h-12 items-center gap-3 rounded-full border py-2 ps-6 pe-2.5 text-[0.95rem] font-medium tracking-[-0.01em] transition-colors duration-500 ease-out-expo",
        dark ? "border-paper/25 text-paper hover:border-sun hover:text-sun" : "border-ink/25 text-ink hover:border-ink",
        className,
      )}
    >
      {t.common.downloadCatalogue}
      <span aria-hidden className="grid size-7 place-items-center rounded-full bg-current/10">
        <DownloadIcon className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" />
      </span>
    </a>
  );
}

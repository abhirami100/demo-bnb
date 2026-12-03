"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/I18nProvider";
import { SITE } from "@/data/site";

/**
 * Official BnB Group mark, a divider, then the Zeal International logo alongside (client brief).
 * `className` styles the BnB home link; on dark backgrounds (`tone="paper"`) the Zeal artwork sits on
 * a white chip because the file is dark-on-transparent.
 */
export function Logo({ className, tone = "ink" }: { className?: string; tone?: "ink" | "paper" }) {
  const { t, l } = useI18n();
  return (
    <span className="inline-flex items-center gap-3 sm:gap-4 xl:gap-3 2xl:gap-4">
      <Link href={l("/")} aria-label={t.common.homeAria} className={cn("inline-flex items-center", className)}>
        <img src="/brand-assets/logo-80.png" alt="" width={56} height={56} className="size-12 shrink-0 sm:size-14" />
      </Link>
      <span aria-hidden className={cn("h-10 w-px", tone === "paper" ? "bg-paper/30" : "bg-ink/25")} />
      <img
        src={SITE.partnerLogo.src}
        alt={SITE.partnerLogo.name}
        width={150}
        height={100}
        className={cn("h-9 w-auto sm:h-10 xl:h-9 2xl:h-10", tone === "paper" && "rounded-lg bg-white px-1.5 py-0.5")}
      />
    </span>
  );
}

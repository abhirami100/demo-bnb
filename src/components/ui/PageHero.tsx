"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { SplitReveal } from "./SplitReveal";
import { useI18n } from "@/i18n/I18nProvider";

/** Shared inner-page header: breadcrumb, oversized title, optional intro + aside. */
export function PageHero({
  crumb,
  title,
  intro,
  aside,
  parent,
}: {
  crumb: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  /** Optional middle breadcrumb (e.g. Branches › Riyadh). */
  parent?: { label: string; href: string };
}) {
  const { t, l } = useI18n();
  return (
    <header className="container-x pt-32 pb-12 lg:pt-44 lg:pb-20">
      <nav aria-label={t.common.breadcrumb} className="eyebrow flex flex-wrap items-center gap-2 text-ink-mute">
        <Link href={l("/")} className="hover:text-ink">
          {t.common.home}
        </Link>
        <span aria-hidden>/</span>
        {parent && (
          <>
            <Link href={l(parent.href)} className="hover:text-ink">
              {parent.label}
            </Link>
            <span aria-hidden>/</span>
          </>
        )}
        <span aria-current="page" className="text-indigo">
          {crumb}
        </span>
      </nav>
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
        <SplitReveal as="h1" trigger="mount" delay={0.35} className="text-display font-semibold lg:col-span-8">
          {title}
        </SplitReveal>
        {(intro || aside) && (
          <div className="lg:col-span-4">
            {intro && <div className="text-lead text-ink-soft">{intro}</div>}
            {aside}
          </div>
        )}
      </div>
    </header>
  );
}

"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DIR, localize, type Locale } from "./config";
import { getDict } from "./index";

const LocaleContext = createContext<Locale>("en");

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

/** Current locale, its dictionary, text direction and a path localizer for internal links. */
export function useI18n() {
  const locale = useContext(LocaleContext);
  return {
    locale,
    t: getDict(locale),
    dir: DIR[locale],
    rtl: locale === "ar",
    l: (path: string) => localize(locale, path),
  };
}

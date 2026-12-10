import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { OG_LOCALE, localize, type Locale } from "./config";
import { getDict } from "./index";

type PageKey = keyof ReturnType<typeof getDict>["seo"]["pages"];

const OG_IMAGE = { url: "/brand-assets/camlin.webp", width: 713, height: 634, alt: "BnB Group stationery" };

/** hreflang alternates for a path that exists in both languages. */
export function languageAlternates(path: string) {
  return { en: path, ar: localize("ar", path), "x-default": path };
}

/** Site-wide defaults for a root layout. */
export function rootMetadata(locale: Locale): Metadata {
  const t = getDict(locale);
  return {
    metadataBase: new URL(SITE.url),
    title: { default: t.seo.defaultTitle, template: "%s | BnB Group" },
    description: t.seo.defaultDescription,
    applicationName: "BnB Group",
    icons: { icon: "/brand-assets/logo-80.png", apple: "/brand-assets/logo-80.png" },
    openGraph: {
      type: "website",
      siteName: t.seo.siteName,
      locale: OG_LOCALE[locale],
      images: [OG_IMAGE],
    },
    formatDetection: { telephone: false },
  };
}

/** Per-page title, description, canonical and hreflang. `path` is the English path (e.g. `/wholesale/`). */
export function pageMetadata(
  locale: Locale,
  path: string,
  page: PageKey | { title: string; description: string },
  opts: { absoluteTitle?: boolean; noindex?: boolean } = {},
): Metadata {
  const t = getDict(locale);
  const { title, description } = typeof page === "string" ? t.seo.pages[page] : page;
  const url = localize(locale, path);
  return {
    title: opts.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: t.seo.siteName,
      title,
      description,
      url,
      locale: OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE[locale === "en" ? "ar" : "en"]],
      images: [OG_IMAGE],
    },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
  };
}

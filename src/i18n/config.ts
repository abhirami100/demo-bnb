export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const DIR: Record<Locale, "ltr" | "rtl"> = { en: "ltr", ar: "rtl" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", ar: "ar_SA" };

/**
 * Prefix an internal path with the locale. English keeps the original URLs (`/aboutus/`),
 * Arabic lives under `/ar/` (`/ar/aboutus/`). External links, hashes and `tel:`/`mailto:` pass through.
 */
export function localize(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE || !path.startsWith("/") || path.startsWith("//")) return path;
  return `/ar${path}`;
}

/** Remove the locale prefix from a pathname: `/ar/brand/` → `/brand/`. */
export function stripLocale(pathname: string): string {
  if (pathname === "/ar" || pathname === "/ar/") return "/";
  return pathname.startsWith("/ar/") ? pathname.slice(3) : pathname;
}

export function localeFromPath(pathname: string | null): Locale {
  return pathname === "/ar" || pathname?.startsWith("/ar/") ? "ar" : "en";
}

/** Same page in the other language (keeps trailing-slash URLs). */
export function switchLocalePath(pathname: string, to: Locale): string {
  const base = stripLocale(pathname);
  return localize(to, base.endsWith("/") ? base : `${base}/`);
}

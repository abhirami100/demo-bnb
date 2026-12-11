import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { StorePopup } from "@/components/layout/StorePopup";
import { I18nProvider } from "@/i18n/I18nProvider";
import { DIR, getDict, localize, type Locale } from "@/i18n";
import { SITE } from "@/data/site";
import { BRANCHES } from "@/data/locations";

/** Shared <html>/<body> for both root layouts (English at `/`, Arabic at `/ar/`). */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDict(locale);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: "BnB Group",
      alternateName: [t.copy.legalName, SITE.legalName],
      legalName: SITE.legalName,
      url: SITE.url,
      logo: `${SITE.url}/brand-assets/logo-80.png`,
      foundingDate: String(SITE.founded),
      sameAs: [SITE.linkedin],
      email: SITE.email,
      telephone: SITE.phone.label,
      address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
      areaServed: [{ "@type": "Country", name: "Saudi Arabia" }],
      contactPoint: [
        { "@type": "ContactPoint", telephone: SITE.phone.label, contactType: "sales", areaServed: "SA", availableLanguage: ["English", "Arabic"] },
        { "@type": "ContactPoint", telephone: SITE.tollFree.label, contactType: "customer service", areaServed: "SA" },
      ],
      department: BRANCHES.map((b) => ({
        "@type": "LocalBusiness",
        name: `BnB Group ${getDict("en").cities[b.id]}`,
        url: `${SITE.url}${localize(locale, `/locations/${b.id}/`)}`,
        address: { "@type": "PostalAddress", addressLocality: getDict("en").cities[b.id], addressCountry: "SA" },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "BnB Group",
      url: `${SITE.url}${localize(locale, "/")}`,
      inLanguage: locale === "ar" ? "ar-SA" : "en",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ];

  return (
    <html lang={locale} dir={DIR[locale]}>
      <body>
        <I18nProvider locale={locale}>
          <a
            href="#main"
            className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:start-4"
          >
            {t.common.skip}
          </a>
          <SmoothScroll>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <WhatsAppButton />
            <StorePopup />
          </SmoothScroll>
        </I18nProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}

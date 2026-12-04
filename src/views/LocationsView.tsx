import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Accent";
import { Button } from "@/components/ui/Button";
import { BranchCards, StoreMediaGrid } from "@/components/locations/StoresSection";
import { ContactCta } from "@/components/home/ContactCta";
import { BRANCH_BY_ID, BRANCHES, STORE_MEDIA, type LocationId } from "@/data/locations";
import { BRANDS } from "@/data/brands";
import { SITE } from "@/data/site";
import { getDict, localize, type Locale } from "@/i18n";
import { brandName } from "@/data/localized";

/** /locations/ — all branches, store & warehouse media, map. */
export function LocationsView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const lo = t.locations;
  return (
    <>
      <PageHero crumb={lo.crumb} title={<Accent parts={lo.title} className="text-indigo" />} intro={<p>{lo.intro}</p>} />
      <section aria-label={lo.crumb} className="container-x pb-20 lg:pb-28">
        <BranchCards />
      </section>

      {STORE_MEDIA.length > 0 && (
        <section aria-labelledby="media-h" className="container-x pb-24 lg:pb-32">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow text-indigo">{lo.mediaEyebrow}</p>
            <h2 id="media-h" className="mt-4 text-h2 font-semibold">
              <Accent parts={lo.mediaTitle} className="text-indigo" />
            </h2>
            <p className="mt-4 text-ink-soft">{lo.mediaBody}</p>
          </div>
          <StoreMediaGrid />
        </section>
      )}

      <section aria-label={t.contact.mapAria} className="container-x pb-24 lg:pb-36">
        <div className="overflow-hidden rounded-[2rem] bg-card">
          <iframe
            src={SITE.mapEmbed}
            title={t.contact.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[26rem] w-full grayscale-[0.4] lg:h-[32rem]"
          />
        </div>
      </section>
      <ContactCta />
    </>
  );
}

/** /locations/<city>/ — one branch: intro, services, contact, brands, other branches. Targets "<service> <city>" searches. */
export function LocationView({ locale, id }: { locale: Locale; id: LocationId }) {
  const t = getDict(locale);
  const lo = t.locations;
  const b = BRANCH_BY_ID[id];
  const city = t.cities[id];
  const l = (p: string) => localize(locale, p);
  const en = getDict("en");

  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE.url}/locations/${id}/#business`,
    name: `BnB Group ${en.cities[id]}`,
    description: t.seo.location.description(city, b.hq),
    url: `${SITE.url}${l(`/locations/${id}/`)}`,
    image: `${SITE.url}/brand-assets/camlin.webp`,
    logo: `${SITE.url}/brand-assets/logo-80.png`,
    telephone: b.phone.label,
    email: b.email,
    address: {
      "@type": "PostalAddress",
      ...(b.address ? { streetAddress: b.address.en } : {}),
      addressLocality: en.cities[id],
      addressRegion: en.locations.regions[id],
      addressCountry: "SA",
    },
    geo: { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "08:30",
        closes: "17:30",
      },
    ],
    parentOrganization: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "AdministrativeArea", name: en.locations.regions[id] },
  };

  return (
    <>
      <PageHero
        crumb={city}
        parent={{ label: lo.crumb, href: "/locations/" }}
        title={
          <>
            {t.seo.location.title(city)}
          </>
        }
        intro={<p>{lo.cityIntro(city, b.hq)}</p>}
        aside={
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={l("/request-quote/")}>{t.common.wholesaleQuote}</Button>
          </div>
        }
      />

      <section aria-label={city} className="container-x pb-24 lg:pb-32">
        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="rounded-[2rem] bg-indigo p-8 text-paper lg:col-span-5 lg:p-10">
            <p className="eyebrow text-sun">{b.hq ? t.common.headOffice : t.common.branch}</p>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-sm text-paper/60">{lo.city}</dt>
                <dd className="mt-1 text-h3 font-semibold">
                  {city}
                  {b.address && <span className="mt-1 block text-base font-normal text-paper/75">{b.address[locale]}</span>}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-paper/60">{lo.region}</dt>
                <dd className="mt-1 text-lg">
                  {lo.regions[id]}
                  {locale === "ar" ? "، " : ", "}
                  {t.country}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-paper/60">{lo.contact}</dt>
                <dd className="mt-1 space-y-1 text-lg">
                  <a href={b.phone.href} dir="ltr" className="block hover:text-sun">
                    {b.phone.label}
                  </a>
                  <a href={SITE.tollFree.href} className="block hover:text-sun">
                    <span dir="ltr">{SITE.tollFree.label}</span> <span className="text-sm text-paper/60">({t.common.tollFreeSuffix})</span>
                  </a>
                  <a href={`mailto:${b.email}`} className="block hover:text-sun">
                    {b.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-paper/60">{lo.hours}</dt>
                <dd className="mt-1">
                  {t.hours[0]}
                  <br />
                  {t.hours[1]}
                </dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={b.mapLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors hover:bg-sun"
              >
                {t.home.stores.directions}
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-paper/30 px-5 text-sm font-medium transition-colors hover:border-paper"
              >
                {t.common.whatsapp}
              </a>
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-7">
            <Reveal delay={0.08} className="rounded-[2rem] bg-card p-8 lg:p-10">
              <h2 className="text-h3 font-semibold">{lo.servicesTitle}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {lo.services.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-marker" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
            {b.mapEmbed ? (
              <div className="overflow-hidden rounded-[2rem] bg-card">
                <iframe
                  src={b.mapEmbed}
                  title={`${t.contact.mapTitle} — ${city}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[22rem] w-full grayscale-[0.4]"
                />
              </div>
            ) : (
              <Reveal delay={0.12} className="rounded-[2rem] bg-paper-2 p-8 lg:p-10">
                <p className="eyebrow text-indigo">{lo.otherBranches}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {BRANCHES.filter((x) => x.id !== id).map((x) => (
                    <li key={x.id}>
                      <Link
                        href={l(`/locations/${x.id}/`)}
                        className="inline-flex min-h-10 items-center rounded-full border border-ink/20 px-4 text-sm font-medium hover:border-ink"
                      >
                        {t.cities[x.id]}
                        {x.hq && <span className="ms-1.5 text-ink-mute">{t.common.hq}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* brands available — product imagery + internal links */}
      <section aria-labelledby="loc-brands" className="border-y border-line bg-card py-24 lg:py-28">
        <div className="container-x">
          <p className="eyebrow text-indigo">{lo.brandsEyebrow}</p>
          <h2 id="loc-brands" className="mt-4 max-w-3xl text-h2 font-semibold">
            {lo.brandsTitle(city)}
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {BRANDS.map((br) => (
              <li key={br.id}>
                <Link href={l(`/brand/#${br.id}`)} className="group block rounded-[1.5rem] bg-paper p-4 transition-colors hover:bg-paper-2">
                  <img
                    src={br.visual}
                    alt={t.brands.productsAlt(brandName(br.name, locale))}
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-2xl object-contain transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  />
                  <span className="mt-3 block text-center text-sm font-medium">{brandName(br.name, locale)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label={lo.otherBranches} className="container-x py-24 lg:py-28">
        <p className="eyebrow mb-8 text-indigo">{lo.otherBranches}</p>
        <BranchCards exclude={id} />
      </section>

      <ContactCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

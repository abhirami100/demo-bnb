import { PageHero } from "@/components/ui/PageHero";
import { Accent } from "@/components/ui/Accent";
import { BrandList } from "@/components/brands/BrandList";
import { ContactCta } from "@/components/home/ContactCta";
import { Button } from "@/components/ui/Button";
import { CatalogueLink } from "@/components/ui/CatalogueLink";
import { getDict, localize, type Locale } from "@/i18n";

export function BrandsView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <>
      <PageHero
        crumb={t.brands.crumb}
        title={<Accent parts={t.brands.title} className="text-indigo" />}
        intro={<p>{t.brands.intro}</p>}
        aside={
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={localize(locale, "/categories/")} variant="outline">
              {t.common.exploreByCategory}
            </Button>
            <CatalogueLink />
          </div>
        }
      />
      <BrandList />
      <ContactCta />
    </>
  );
}

import { PageHero } from "@/components/ui/PageHero";
import { Accent } from "@/components/ui/Accent";
import { BrandList } from "@/components/brands/BrandList";
import { ContactCta } from "@/components/home/ContactCta";
import { getDict, type Locale } from "@/i18n";

export function BrandsView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <>
      <PageHero crumb={t.brands.crumb} title={<Accent parts={t.brands.title} className="text-indigo" />} intro={<p>{t.brands.intro}</p>} />
      <BrandList />
      <ContactCta />
    </>
  );
}

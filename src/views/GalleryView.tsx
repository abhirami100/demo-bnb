import { PageHero } from "@/components/ui/PageHero";
import { Accent } from "@/components/ui/Accent";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";
import { GALLERY } from "@/data/gallery.generated";
import { COLLECTIONS } from "@/data/collections";
import { Button } from "@/components/ui/Button";
import { CatalogueLink } from "@/components/ui/CatalogueLink";
import { getDict, localize, type Locale } from "@/i18n";

export function GalleryView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <>
      <PageHero
        crumb={t.gallery.crumb}
        title={<Accent parts={t.gallery.title} className="text-indigo" />}
        intro={<p>{t.gallery.intro(GALLERY.length, COLLECTIONS.length)}</p>}
        aside={
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={localize(locale, "/categories/")} variant="outline">
              {t.common.exploreByCategory}
            </Button>
            <CatalogueLink />
          </div>
        }
      />
      <GalleryExplorer />
    </>
  );
}

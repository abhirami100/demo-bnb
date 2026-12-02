import { PageHero } from "@/components/ui/PageHero";
import { Accent } from "@/components/ui/Accent";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";
import { GALLERY } from "@/data/gallery.generated";
import { COLLECTIONS } from "@/data/collections";
import { getDict, type Locale } from "@/i18n";

export function GalleryView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <>
      <PageHero
        crumb={t.gallery.crumb}
        title={<Accent parts={t.gallery.title} className="text-indigo" />}
        intro={<p>{t.gallery.intro(GALLERY.length, COLLECTIONS.length)}</p>}
      />
      <GalleryExplorer />
    </>
  );
}

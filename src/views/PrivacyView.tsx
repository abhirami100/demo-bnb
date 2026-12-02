import { PageHero } from "@/components/ui/PageHero";
import { PRIVACY } from "@/data/privacy.generated";
import { PRIVACY_AR } from "@/data/ar/privacy";
import { getDict, type Locale } from "@/i18n";

export function PrivacyView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const blocks = locale === "ar" ? PRIVACY_AR : PRIVACY;
  return (
    <>
      <PageHero crumb={t.privacy.crumb} title={t.privacy.title} />
      <article className="container-x pb-24 lg:pb-36">
        <div className="max-w-3xl space-y-4 leading-relaxed text-ink-soft lg:ms-[25%]">
          {t.privacy.note && <p className="rounded-2xl bg-card px-5 py-4 text-sm">{t.privacy.note}</p>}
          {blocks.map((b, i) =>
            "h" in b ? (
              <h2 key={i} className="pt-8 text-h3 font-semibold text-ink first:pt-0">
                {b.h}
              </h2>
            ) : (
              <p key={i}>{b.p}</p>
            ),
          )}
        </div>
      </article>
    </>
  );
}

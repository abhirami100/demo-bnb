import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { PRIVACY, type PrivacyBlock } from "@/data/privacy.generated";
import { PRIVACY_AR } from "@/data/ar/privacy";
import { getDict, type Locale } from "@/i18n";

const HEADING = {
  2: "pt-10 text-h3 font-semibold text-ink first:pt-0",
  3: "pt-6 text-xl font-semibold text-ink",
  4: "pt-4 text-lg font-semibold text-ink",
} as const;

/** Renders the policy with the same structure as bnbgroup.org: three heading levels, paragraphs and bullet lists. */
function renderBlocks(blocks: PrivacyBlock[]) {
  const out: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if ("li" in b) {
      // Consecutive list items form one bullet list.
      const items: string[] = [];
      while (i < blocks.length && "li" in blocks[i]) items.push((blocks[i++] as { li: string }).li);
      i--;
      out.push(
        <ul key={i} className="list-disc space-y-2 ps-6 marker:text-indigo">
          {items.map((li, j) => (
            <li key={j}>{li}</li>
          ))}
        </ul>,
      );
    } else if ("h" in b) {
      const Tag = `h${b.level}` as "h2" | "h3" | "h4";
      out.push(
        <Tag key={i} className={HEADING[b.level]}>
          {b.h}
        </Tag>,
      );
    } else {
      out.push(<p key={i}>{b.p}</p>);
    }
  }
  return out;
}

export function PrivacyView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const blocks = locale === "ar" ? PRIVACY_AR : PRIVACY;
  return (
    <>
      <PageHero crumb={t.privacy.crumb} title={t.privacy.title} />
      <article className="container-x pb-24 lg:pb-36">
        <div className="max-w-3xl space-y-4 leading-relaxed text-ink-soft lg:ms-[25%]">
          {t.privacy.note && <p className="rounded-2xl bg-card px-5 py-4 text-sm">{t.privacy.note}</p>}
          {renderBlocks(blocks)}
        </div>
      </article>
    </>
  );
}

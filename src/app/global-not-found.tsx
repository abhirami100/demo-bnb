import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/noto-kufi-arabic/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | BnB Group",
  robots: { index: false, follow: true },
};

/** 404 for any unmatched URL (the app has two root layouts, so this one renders its own <html>). Bilingual. */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="container-x flex min-h-svh flex-col justify-center py-20">
          <p className="eyebrow text-indigo">404</p>
          <h1 className="mt-6 text-display font-semibold">
            This page is <span className="serif-accent font-normal text-indigo">blank</span>.
          </h1>
          <p className="mt-6 max-w-md text-lead text-ink-soft">The page you were looking for doesn’t exist — but the collection does.</p>
          <p lang="ar" dir="rtl" className="mt-4 max-w-md text-lead text-ink-soft">
            الصفحة التي تبحث عنها غير موجودة — لكن مجموعتنا موجودة.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-medium text-paper hover:bg-indigo">
              Back home
            </Link>
            <Link href="/gallery/" className="inline-flex min-h-12 items-center rounded-full border border-ink/25 px-6 font-medium hover:border-ink">
              Browse the gallery
            </Link>
            <Link href="/ar/" lang="ar" className="inline-flex min-h-12 items-center rounded-full border border-ink/25 px-6 font-medium hover:border-ink">
              العودة للرئيسية
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}

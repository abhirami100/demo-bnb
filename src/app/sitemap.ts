import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { BRANCHES } from "@/data/locations";
import { localize } from "@/i18n/config";

export const dynamic = "force-static";

/** Every public page in English and Arabic, each with hreflang alternates. (home-2 is a hidden variant: excluded.) */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/wholesale/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/request-quote/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/brand/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/categories/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/gallery/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/locations/", priority: 0.8, changeFrequency: "monthly" },
    ...BRANCHES.map((b) => ({ path: `/locations/${b.id}/`, priority: 0.7, changeFrequency: "monthly" as const })),
    { path: "/aboutus/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact-us/", priority: 0.7, changeFrequency: "yearly" },
    { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly" },
  ];
  return paths.flatMap(({ path, priority, changeFrequency }) => {
    const languages = { en: `${SITE.url}${path}`, ar: `${SITE.url}${localize("ar", path)}` };
    return (["en", "ar"] as const).map((loc) => ({
      url: languages[loc],
      changeFrequency,
      priority: loc === "en" ? priority : Math.round(priority * 90) / 100,
      alternates: { languages },
    }));
  });
}

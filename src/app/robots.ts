import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/** Crawl every page; the form endpoints under /api/ are POST-only and have nothing to index. */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = await siteUrl();
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${base}/sitemap.xml`, host: base };
}

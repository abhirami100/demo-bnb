import { headers } from "next/headers";
import { SITE } from "@/data/site";

const LIVE_HOSTS = new Set(["bnbgroup.org", "www.bnbgroup.org"]);

/**
 * Base URL for the current request: https://bnbgroup.org on the live domain, otherwise the
 * host the page was requested on (Cloudways test link, localhost …). Works behind a reverse proxy.
 * Reading headers makes the calling route dynamic, so it is resolved per request, not at build time.
 */
export async function siteUrl(): Promise<string> {
  const h = await headers();
  const host = (h.get("x-forwarded-host") ?? h.get("host") ?? "").split(",")[0].trim().toLowerCase();
  if (!host || LIVE_HOSTS.has(host.replace(/:\d+$/, ""))) return SITE.url;
  const proto = h.get("x-forwarded-proto")?.split(",")[0].trim() ?? (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
  return `${proto}://${host}`;
}

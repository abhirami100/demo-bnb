import { existsSync } from "node:fs";
import type { NextConfig } from "next";

/**
 * Product catalogue PDF. Drop the current catalogue at this path (same file name) to publish it;
 * every "Download Catalogue" button appears automatically on the next build, and stays hidden while
 * the file is missing so the site never links to a 404.
 */
const CATALOGUE_PATH = "/catalogue/bnb-group-catalogue.pdf";
const catalogueUrl = existsSync(`${__dirname}/public${CATALOGUE_PATH}`) ? CATALOGUE_PATH : "";

/**
 * Static export: the site is deployed as plain files on the existing nginx host,
 * next to the existing PHP mailer at /mailserver/server.php that the contact form posts to.
 * `trailingSlash` emits /gallery/index.html so the current URLs keep working.
 * English lives at the original URLs, Arabic under /ar/ (two root layouts, so a global 404 page).
 * NEXT_DIST_DIR lets a verification build run without touching a running dev server's `.next`.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
  distDir: process.env.NEXT_DIST_DIR || ".next",
  experimental: { globalNotFound: true },
  env: { NEXT_PUBLIC_CATALOGUE_URL: catalogueUrl },
};

export default nextConfig;

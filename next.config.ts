import type { NextConfig } from "next";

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
};

export default nextConfig;

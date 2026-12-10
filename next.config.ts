import { existsSync } from "node:fs";
import type { NextConfig } from "next";

/**
 * Product catalogue PDF. Drop the current catalogue at this path (same file name) to publish it;
 * every "Download Catalogue" button appears automatically on the next build, and stays hidden while
 * the file is missing so the site never links to a 404.
 */
const CATALOGUE_PATH = "/catalogue/bnb-group-catalogue.pdf";
const catalogueUrl = existsSync(`${__dirname}/public${CATALOGUE_PATH}`)
	? CATALOGUE_PATH
	: "";

/**
 * Standard Next.js server app (`next build` + `next start`): served on https://bnbgroup.org.
 * The forms post to route handlers in src/app/api that send email through Elastic Email (see .env.example).
 * `trailingSlash` keeps the original URLs (/aboutus/, /contact-us/ …).
 * English lives at the original URLs, Arabic under /ar/ (two root layouts, so a global 404 page).
 * NEXT_DIST_DIR lets a verification build run without touching a running dev server's `.next`.
 */
const nextConfig: NextConfig = {
	trailingSlash: true,
	images: { unoptimized: true },
	reactStrictMode: true,
	outputFileTracingRoot: __dirname,
	distDir: process.env.NEXT_DIST_DIR || ".next",
	experimental: { globalNotFound: true },
	// Don't let `next dev` generate an AGENTS.md file in the project root.
	agentRules: false,
	env: { NEXT_PUBLIC_CATALOGUE_URL: catalogueUrl },
	/**
	 * `next start` serves /public with `max-age=0`, so every visit re-downloads the photos.
	 * Images are cached for 30 days (and served stale for a further 7 while revalidating);
	 * replacing a file under the same name shows up within that window. `/_next/static` is already immutable.
	 */
	async headers() {
		const longCache = [
			{
				key: "Cache-Control",
				value: "public, max-age=2592000, stale-while-revalidate=604800",
			},
		];
		return [
			"/gallery/:path*",
			"/products/:path*",
			"/brand-assets/:path*",
			"/stores/:path*",
		].map((source) => ({
			source,
			headers: longCache,
		}));
	},
	output: "standalone",
};

export default nextConfig;

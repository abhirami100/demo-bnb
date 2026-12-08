# BnB Group — website revamp

Next.js (App Router, Node server) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger + SplitText · Framer Motion · React Three Fiber · Lenis.

## Run

```bash
npm install
cp .env.example .env.local   # fill in the Elastic Email credentials (forms won't send without them)
npm run dev                  # http://localhost:3000 (judge performance on a production build)
npm run build && npm start   # production build + server
```

## Forms & email

Every form posts JSON to a route handler, which emails the BnB inbox (reply-to = visitor) and sends the visitor a
confirmation in the page language, through Elastic Email SMTP (nodemailer):

| Form | Page(s) | Endpoint | Templates (`src/lib/mail/templates.ts`) | Inbox |
| --- | --- | --- | --- | --- |
| `ContactForm` | `/contact-us/` | `POST /api/contact/` | `contactNotification`, `contactAutoReply` | `MAIL_TO_CONTACT` |
| `WholesaleForm source="wholesale"` | `/wholesale/` | `POST /api/wholesale/` | `wholesaleNotification`, `wholesaleAutoReply` | `MAIL_TO_SALES` |
| `WholesaleForm source="rfq"` | `/request-quote/` | `POST /api/wholesale/` | same, with quote-request wording | `MAIL_TO_SALES` |

All settings are environment variables (see `.env.example`). Visitor input is validated and HTML-escaped on the
server; a hidden honeypot field and a per-IP rate limit (5 per 10 min) keep basic spam out.

## Deploy

A standard Next.js server app, host-neutral (no Vercel-specific config):

- **Vercel (current preview)** — add the `.env.example` variables under Project → Settings → Environment Variables.
- **Cloudways (production, later)** — Node.js application: `npm ci && npm run build`, then run `npm start`
  (or `next start -p <port>`) under a process manager and point the domain at it; set the same environment variables.

URLs are unchanged (`/aboutus/`, `/brand/`, `/gallery/`, `/contact-us/`, `/privacy-policy/`); `trailingSlash` keeps
the trailing slashes.

## Content provenance

All copy, product photos, logos and brand descriptions come from the current bnbgroup.org:

- Gallery photos are served as responsive webp (`public/gallery/w480|w960`); their dimensions and placeholder colours
  are in `src/data/gallery.generated.ts` (471 products, generated once from the old site's photos). Art & Craft
  product names were transcribed from the names printed on the photos; other products have no published names and are
  labelled “Collection — No. n”.
- Best sellers: drop new packshots in `public/best-seller/` and run `node scripts/build-best-sellers.mjs`.
- Hero / showcase product cut-outs: `public/products/*.webp`; run `node scripts/build-cutouts.mjs` after adding one.

## Structure

- `src/app` — routes (home, aboutus, brand, categories, gallery, wholesale, request-quote, locations, contact-us,
  privacy-policy, 404, sitemap, robots) and `api/` form endpoints; Arabic under `src/app/ar`
- `src/components/home` — hero, intro, pinned showcase, collections, featured rail, why-BnB, brand story, marquee, CTA
- `src/components/flat` — product cut-out art for the hero and showcase
- `src/lib/mail` — Elastic Email transport and the email templates for every form
- `src/data` — site copy, brands, collections, generated gallery & privacy text

## Accessibility & performance notes

- `prefers-reduced-motion`: no smooth scrolling, static showcase, transforms disabled.
- Hero animations pause while the hero is off-screen.
- Fonts are self-hosted (no build-time network).

import { COPY, SITE } from "@/data/site";
import { BRANDS } from "@/data/brands";
import { siteUrl } from "@/lib/site-url";

/** /llms.txt — a Markdown summary of the site for AI agents (https://llmstxt.org). */
export async function GET() {
  const base = await siteUrl();
  const u = (path: string) => `${base}${path}`;
  const body = `# ${SITE.name}

> ${COPY.aboutIntro.split(". ").slice(0, 2).join(". ")}.

${SITE.name} (${SITE.legalName}) has its head office in ${SITE.headOffice} and branches in ${SITE.branches.join(", ")}. The site is available in English and Arabic (under /ar/).

## Pages

- [Home](${u("/")}): overview of the company, brands and product range
- [About Us](${u("/aboutus/")}): history, vision and mission
- [Our Brands](${u("/brand/")}): the brands ${SITE.name} distributes
- [Categories](${u("/categories/")}): products by category
- [Gallery](${u("/gallery/")}): product photography
- [Locations](${u("/locations/")}): head office and branches
- [Wholesale](${u("/wholesale/")}): wholesale supply
- [Request a Quote](${u("/request-quote/")}): wholesale quote form
- [Contact Us](${u("/contact-us/")}): phone, email and enquiry form

## Brands

${BRANDS.map((b) => `- ${b.name}`).join("\n")}

## Contact

- Email: ${SITE.email}
- Phone: ${SITE.phone.label}
- Toll free: ${SITE.tollFree.label}
- Hours: ${SITE.hours.join("; ")}

## Optional

- [Sitemap](${u("/sitemap.xml")})
- [Arabic site](${u("/ar/")})
`;
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}

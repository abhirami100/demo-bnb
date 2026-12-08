import { mailConfig } from "@/lib/mail/transport";
import { wholesaleAutoReply, wholesaleNotification, type WholesaleData } from "@/lib/mail/templates";
import { deliver, json, locale, longStr, originOf, pagePath, rateLimited, str, validEmail, validPhone } from "@/lib/mail/send";

export const runtime = "nodejs"; // nodemailer needs Node (not the Edge runtime)
export const dynamic = "force-dynamic";

/**
 * POST /api/wholesale/ — the wholesale enquiry form (src/components/wholesale/WholesaleForm.tsx).
 * Used on /wholesale/ (source "wholesale") and /request-quote/ (source "rfq"); each gets its own emails.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  if (str(body.website)) return json({ ok: true }); // honeypot
  if (rateLimited(req)) return json({ ok: false, error: "rate_limited" }, 429);

  const source = body.source === "rfq" ? "rfq" : "wholesale";
  const d: WholesaleData = {
    source,
    name: str(body.name),
    company: str(body.company),
    email: str(body.email),
    number: str(body.number, 40),
    city: str(body.city),
    business: str(body.business),
    interests: (Array.isArray(body.interests) ? body.interests : []).map((v) => str(v)).filter(Boolean).slice(0, 60),
    quantity: str(body.quantity),
    details: longStr(body.details),
    page: pagePath(body.page) || (source === "rfq" ? "/request-quote/" : "/wholesale/"),
    locale: locale(body.locale),
  };

  const invalid = [
    !d.company && "company",
    !d.name && "name",
    !validEmail(d.email) && "email",
    !validPhone(d.number) && "number",
    !d.city && "city",
    !d.business && "business",
    !d.interests.length && "interests",
    !d.quantity && "quantity",
  ].filter(Boolean) as string[];
  if (invalid.length) return json({ ok: false, error: "invalid", fields: invalid }, 422);

  try {
    const origin = originOf(req);
    await deliver({
      to: mailConfig().salesTo,
      visitor: { name: d.name, email: d.email },
      notification: wholesaleNotification(d, origin),
      autoReply: wholesaleAutoReply(d, origin),
    });
    return json({ ok: true });
  } catch (err) {
    console.error("[mail] wholesale form failed", err);
    return json({ ok: false, error: "send_failed" }, 502);
  }
}

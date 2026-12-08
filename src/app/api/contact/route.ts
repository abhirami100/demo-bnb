import { mailConfig } from "@/lib/mail/transport";
import { contactAutoReply, contactNotification, type ContactData } from "@/lib/mail/templates";
import { deliver, json, locale, longStr, originOf, pagePath, rateLimited, str, validEmail, validPhone } from "@/lib/mail/send";

export const runtime = "nodejs"; // nodemailer needs Node (not the Edge runtime)
export const dynamic = "force-dynamic";

/** POST /api/contact/ — the Contact Us form (src/components/contact/ContactForm.tsx). */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  // Honeypot: real visitors never see or fill the "website" field. Pretend success for bots.
  if (str(body.website)) return json({ ok: true });
  if (rateLimited(req)) return json({ ok: false, error: "rate_limited" }, 429);

  const d: ContactData = {
    name: str(body.name),
    company: str(body.company),
    email: str(body.email),
    number: str(body.number, 40),
    message: longStr(body.message),
    page: pagePath(body.page) || "/contact-us/",
    locale: locale(body.locale),
  };

  const invalid = [
    !d.name && "name",
    !validEmail(d.email) && "email",
    !validPhone(d.number) && "number",
    !d.message && "message",
  ].filter(Boolean) as string[];
  if (invalid.length) return json({ ok: false, error: "invalid", fields: invalid }, 422);

  try {
    const origin = originOf(req);
    await deliver({
      to: mailConfig().contactTo,
      visitor: { name: d.name, email: d.email },
      notification: contactNotification(d, origin),
      autoReply: contactAutoReply(d, origin),
    });
    return json({ ok: true });
  } catch (err) {
    console.error("[mail] contact form failed", err);
    return json({ ok: false, error: "send_failed" }, 502);
  }
}

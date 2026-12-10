import { EMAIL_RE, PHONE_RE, cleanPhone } from "@/components/contact/fields";
import { getTransport, mailConfig } from "./transport";
import { LOGO_CID, LOGO_PNG_BASE64 } from "./logo";
import type { Locale, Mail } from "./templates";

/** Field-length caps so a single request can't push huge payloads into the inbox. */
const MAX = { short: 200, long: 5000 };

export const str = (v: unknown, max = MAX.short) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const longStr = (v: unknown) => str(v, MAX.long);
export const locale = (v: unknown): Locale => (v === "ar" ? "ar" : "en");
/** Only keep a same-site path for "Sent from" (never echo arbitrary URLs into the email). */
export const pagePath = (v: unknown) => {
  const s = str(v);
  return /^\/[\w\-/]*$/.test(s) ? s : "";
};

export const validEmail = (v: string) => EMAIL_RE.test(v);
export const validPhone = (v: string) => PHONE_RE.test(cleanPhone(v));

/**
 * Basic abuse protection, per server instance: at most LIMIT submissions per IP per window.
 * Good enough for a company site; put a WAF / captcha in front if spam becomes a problem.
 */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

export function rateLimited(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > LIMIT;
}

/** Public origin of the request (for links and the logo in emails); works behind Vercel / Cloudways proxies. */
export function originOf(req: Request) {
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  if (env) return env.replace(/\/$/, "");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto") ?? "https";
  return host ? `${proto}://${host}` : new URL(req.url).origin;
}

export const json = (body: { ok: boolean; error?: string; fields?: string[] }, status = 200) => Response.json(body, { status });

/**
 * Sends the notification to the BnB inbox (reply-to = visitor), then the auto-reply to the visitor.
 * The enquiry counts as delivered once the notification is sent; a failed auto-reply is only logged.
 */
export async function deliver({ to, visitor, notification, autoReply }: { to: string; visitor: { name: string; email: string }; notification: Mail; autoReply: Mail }) {
  const { from } = mailConfig();
  const transport = getTransport();
  // Inline logo referenced by the layout as cid:LOGO_CID.
  const attachments = [{ filename: "bnb-logo.png", content: LOGO_PNG_BASE64, encoding: "base64", contentType: "image/png", cid: LOGO_CID, contentDisposition: "inline" as const }];
  await transport.sendMail({
    from,
    to,
    replyTo: { name: visitor.name, address: visitor.email },
    subject: notification.subject,
    html: notification.html,
    text: notification.text,
    attachments,
  });
  try {
    await transport.sendMail({ from, to: { name: visitor.name, address: visitor.email }, subject: autoReply.subject, html: autoReply.html, text: autoReply.text, attachments });
  } catch (err) {
    console.error("[mail] auto-reply failed", err);
  }
}

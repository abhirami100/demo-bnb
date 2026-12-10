import { SITE } from "@/data/site";
import { LOGO_CID } from "./logo";

/** Brand colours (globals.css): indigo-deep, indigo, sun, ink, paper. */
const C = { deep: "#12154d", indigo: "#2b3194", sun: "#f4d23c", ink: "#121318", soft: "#4b4c57", mute: "#8a8a94", paper: "#f3f0e9", line: "#e9e5db" };

/** Every visitor-supplied value goes through this before it is put into an email. */
export const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Escaped multi-line text. */
export const multiline = (v: unknown) => esc(v).replace(/\r?\n/g, "<br>");

export type Row = { label: string; value: string; href?: string; html?: boolean };

/** Label/value table used for the enquiry details (values are escaped unless `html`). */
export function detailsTable(rows: Row[], dir: "ltr" | "rtl" = "ltr") {
  const align = dir === "rtl" ? "right" : "left";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${rows
    .filter((r) => r.value)
    .map((r) => {
      const value = r.html ? r.value : multiline(r.value);
      const cell = r.href ? `<a href="${esc(r.href)}" style="color:${C.indigo};text-decoration:none;">${value}</a>` : value;
      return `<tr>
  <td style="padding:12px 0;border-bottom:1px solid ${C.line};width:36%;vertical-align:top;text-align:${align};font-size:12px;font-weight:700;color:${C.deep};text-transform:uppercase;letter-spacing:.5px;">${esc(r.label)}</td>
  <td style="padding:12px 0;border-bottom:1px solid ${C.line};vertical-align:top;text-align:${align};font-size:15px;color:${C.ink};line-height:1.6;">${cell}</td>
</tr>`;
    })
    .join("")}</table>`;
}

/** Small coloured tag shown under the header title (form name). */
export const tag = (text: string) =>
  `<span style="display:inline-block;margin-top:12px;padding:4px 12px;border-radius:999px;background:${C.sun};color:${C.ink};font-size:12px;font-weight:700;letter-spacing:.5px;">${esc(text)}</span>`;

export const p = (html: string) => `<p style="margin:0 0 16px;font-size:15px;color:${C.soft};line-height:1.7;">${html}</p>`;

export const button = (label: string, href: string) =>
  `<a href="${esc(href)}" style="display:inline-block;margin-top:8px;padding:12px 22px;border-radius:999px;background:${C.deep};color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">${esc(label)}</a>`;

/**
 * Shared email shell: BnB header, white card, footer with the company contacts.
 * The logo is an inline attachment (cid:), added by `deliver`, so it shows even when the site URL is not reachable.
 */
export function layout({
  title,
  badge,
  body,
  dir = "ltr",
  lang = "en",
  footerNote,
}: {
  origin: string;
  title: string;
  badge?: string;
  body: string;
  dir?: "ltr" | "rtl";
  lang?: "en" | "ar";
  footerNote?: string;
}) {
  const font = lang === "ar" ? "Tahoma,Arial,sans-serif" : "Arial,Helvetica,sans-serif";
  const year = new Date().getFullYear();
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:${C.paper};font-family:${font};" dir="${dir}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.paper};padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;">
        <tr>
          <td style="background:${C.deep};padding:28px 36px;text-align:center;">
            <img src="cid:${LOGO_CID}" width="48" height="48" alt="${esc(SITE.name)}" style="display:block;margin:0 auto 10px;border:0;">
            <p style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">${esc(title)}</p>
            ${badge ? tag(badge) : ""}
          </td>
        </tr>
        <tr><td style="padding:32px 36px;text-align:${dir === "rtl" ? "right" : "left"};">${body}</td></tr>
        <tr>
          <td style="background:${C.paper};padding:20px 36px;text-align:center;border-top:1px solid ${C.line};">
            ${footerNote ? `<p style="margin:0 0 8px;font-size:12px;color:${C.mute};">${esc(footerNote)}</p>` : ""}
            <p style="margin:0;font-size:12px;color:${C.mute};" dir="ltr">${esc(SITE.legalName)} · <a href="mailto:${esc(SITE.email)}" style="color:${C.indigo};">${esc(SITE.email)}</a> · ${esc(SITE.tollFree.label)}</p>
            <p style="margin:6px 0 0;font-size:12px;color:${C.mute};" dir="ltr">© ${year} ${esc(SITE.name)}</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

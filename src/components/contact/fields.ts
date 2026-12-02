import { cn } from "@/lib/cn";

/** Shared floating-label field styling for the contact and wholesale forms. */
export const inputCls = (err?: string) =>
  cn(
    "peer w-full rounded-2xl border bg-card px-5 pt-6 pb-2.5 text-base outline-none transition-colors duration-300 placeholder-transparent focus:border-indigo focus:bg-white",
    err ? "border-marker" : "border-line",
  );

export const labelCls =
  "pointer-events-none absolute top-2 start-5 text-xs text-ink-mute transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-indigo";

/** Select boxes always show their value, so the label stays small. */
export const selectCls = (err?: string) =>
  cn(
    "w-full appearance-none rounded-2xl border bg-card px-5 pt-6 pb-2.5 text-base outline-none transition-colors duration-300 focus:border-indigo focus:bg-white invalid:text-ink-mute",
    err ? "border-marker" : "border-line",
  );
export const staticLabelCls = "pointer-events-none absolute top-2 start-5 text-xs text-ink-mute";

export const errCls = "mt-1.5 ps-2 text-sm text-marker";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_RE = /^\+?\d{7,15}$/;
export const cleanPhone = (v: string) => v.replace(/[\s()-]/g, "");

/** POST urlencoded fields to the existing PHP mailer (same format as the current site). */
export async function postToMailer(endpoint: string, fields: Record<string, string>) {
  const body = new URLSearchParams(fields);
  const res = await fetch(endpoint, {
    method: "POST",
    body: body.toString(),
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  if (!res.ok) throw new Error(String(res.status));
}

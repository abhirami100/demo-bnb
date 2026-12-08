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

/** Form endpoints (Next.js route handlers in src/app/api, sent through Elastic Email). */
export const FORM_ENDPOINTS = { contact: "/api/contact/", wholesale: "/api/wholesale/" } as const;

/** Hidden spam trap: visitors never see it, bots that fill every field are dropped by the API. */
export const HONEYPOT = "website";

/** POST the form as JSON; throws when the server could not send the email. */
export async function postForm(endpoint: string, payload: Record<string, unknown>) {
  const res = await fetch(endpoint, {
    method: "POST",
    body: JSON.stringify({ ...payload, page: window.location.pathname }),
    headers: { "Content-Type": "application/json" },
  });
  const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
  if (!res.ok || !data?.ok) throw new Error(String(res.status));
}

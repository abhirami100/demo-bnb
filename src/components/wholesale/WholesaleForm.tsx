"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { SITE } from "@/data/site";
import { BRANDS } from "@/data/brands";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/I18nProvider";
import { getDict } from "@/i18n";
import { brandName } from "@/data/localized";
import {
  EMAIL_RE,
  PHONE_RE,
  cleanPhone,
  postToMailer,
} from "@/components/contact/fields";

type Status = "idle" | "sending" | "sent" | "error";
type Field = "company" | "name" | "email" | "number" | "city" | "business" | "interests" | "quantity";
type Errors = Partial<Record<Field, string>>;

/** Option values are always the English labels, so the sales inbox reads the same for both languages. */
const EN = getDict("en").wholesale.form;
const BRAND_NAMES = BRANDS.map((b) => b.name);

/**
 * Wholesale enquiry → the existing PHP mailer. Sends the standard fields (name, company, email, number,
 * message) with every wholesale detail compiled into `message`, plus the individual fields, so it works
 * with the current mailer and stays parseable if the mailer is upgraded later.
 */
export function WholesaleForm() {
  const { t, locale } = useI18n();
  const w = t.wholesale.form;
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  /** How many products/brands are ticked (shown as a live count). */
  const [picked, setPicked] = useState(0);

  function validate(d: FormData): Errors {
    const e: Errors = {};
    const req = (k: Field) => {
      if (!String(d.get(k) ?? "").trim()) e[k] = w.errRequired;
    };
    req("company");
    req("name");
    const email = String(d.get("email") ?? "").trim();
    if (!email) e.email = t.form.errEmail;
    else if (!EMAIL_RE.test(email)) e.email = t.form.errEmailInvalid;
    const phone = cleanPhone(String(d.get("number") ?? ""));
    if (!phone) e.number = t.form.errPhone;
    else if (!PHONE_RE.test(phone)) e.number = t.form.errPhoneInvalid;
    req("city");
    req("business");
    req("quantity");
    if (!d.getAll("interests").length) e.interests = w.errInterests;
    return e;
  }

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const d = new FormData(ev.currentTarget);
    const errs = validate(d);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      ev.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const interests = d.getAll("interests").map(String);
    const message = [
      `[${EN.subject}]${locale === "ar" ? " — submitted from the Arabic site" : ""}`,
      `Company: ${get("company")}`,
      `Contact person: ${get("name")}`,
      `City: ${get("city")}`,
      `Business type: ${get("business")}`,
      `Interested in: ${interests.join(", ")}`,
      `Estimated quantity: ${get("quantity")}`,
      get("details") && `Details: ${get("details")}`,
    ]
      .filter(Boolean)
      .join("\n");

    setStatus("sending");
    try {
      await postToMailer(SITE.mailEndpoint, {
        name: get("name"),
        company: get("company"),
        email: get("email"),
        number: get("number"),
        message,
        subject: EN.subject,
        enquiry_type: "wholesale",
        city: get("city"),
        business_type: get("business"),
        interests: interests.join(", "),
        quantity: get("quantity"),
        language: locale,
      });
      setStatus("sent");
      form.current?.reset();
      setPicked(0);
    } catch {
      setStatus("error");
    }
  };


  /* Frosted-glass fields for the dark wholesale band (the contact page keeps the shared light fields). */
  const fieldCls = (err?: string) =>
    cn(
      "peer w-full rounded-2xl border bg-paper/[0.06] px-5 pt-6 pb-2.5 text-base text-paper outline-none backdrop-blur transition-colors duration-300 placeholder-transparent hover:border-paper/30 focus:border-sun focus:bg-paper/[0.1]",
      err ? "border-marker" : "border-paper/15",
    );
  const labelCls =
    "pointer-events-none absolute top-2 start-5 text-xs text-paper/55 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-sun";
  const staticLabelCls = "pointer-events-none absolute top-2 start-5 text-xs text-paper/55";
  const errCls = "mt-1.5 ps-2 text-sm text-coral";

  const text = (name: Field, label: string, type: string, autoComplete: string) => {
    const err = errors[name];
    const ltr = type === "email" || type === "tel";
    return (
      <div className="relative">
        <input
          id={`ws-${name}`}
          name={name}
          type={type}
          autoComplete={autoComplete}
          placeholder={label}
          required
          dir={ltr ? "ltr" : undefined}
          aria-invalid={!!err}
          aria-describedby={err ? `ws-${name}-err` : undefined}
          className={cn(fieldCls(err), ltr && "rtl:text-right")}
        />
        <label htmlFor={`ws-${name}`} className={labelCls}>
          {label} *
        </label>
        {err && (
          <p id={`ws-${name}-err`} className={errCls}>
            {err}
          </p>
        )}
      </div>
    );
  };

  const select = (name: Field, label: string, placeholder: string, options: readonly string[], values: readonly string[]) => {
    const err = errors[name];
    return (
      <div className="relative">
        <select
          id={`ws-${name}`}
          name={name}
          required
          defaultValue=""
          aria-invalid={!!err}
          aria-describedby={err ? `ws-${name}-err` : undefined}
          className={cn(fieldCls(err), "appearance-none pe-12 [color-scheme:dark] invalid:text-paper/55")}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o, i) => (
            <option key={values[i]} value={values[i]}>
              {o}
            </option>
          ))}
        </select>
        <label htmlFor={`ws-${name}`} className={staticLabelCls}>
          {label} *
        </label>
        <svg viewBox="0 0 16 16" className="pointer-events-none absolute end-5 top-1/2 size-4 -translate-y-1/2 text-paper/55" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="m4 6 4 4 4-4" />
        </svg>
        {err && (
          <p id={`ws-${name}-err`} className={errCls}>
            {err}
          </p>
        )}
      </div>
    );
  };

  /** Toggle pill (checkbox or radio) with a check mark that appears when selected. */
  const pill = (type: "checkbox" | "radio", name: string, value: string, label: string) => (
    <label key={value} className="cursor-pointer">
      <input type={type} name={name} value={value} className="peer sr-only" />
      <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/15 bg-paper/[0.06] px-4 text-sm text-paper/85 transition-[background-color,border-color,color,padding] duration-300 hover:border-paper/40 hover:text-paper peer-checked:border-sun peer-checked:bg-sun peer-checked:ps-2.5 peer-checked:font-medium peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sun [&>svg]:hidden peer-checked:[&>svg]:block">
        <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m3.5 8.5 3 3 6-7" />
        </svg>
        {label}
      </span>
    </label>
  );

  const step = (n: number, label: string, children: React.ReactNode, aside?: React.ReactNode) => (
    <div className="py-7 first:pt-0 sm:py-8">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-sun/40 text-xs font-semibold text-sun tabular-nums">{n}</span>
        <h3 className="font-semibold tracking-[-0.01em] text-paper">{label}</h3>
        <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-paper/15 to-transparent rtl:bg-gradient-to-l" />
        {aside}
      </div>
      {children}
    </div>
  );

  const groupLabel = "eyebrow mb-3 text-paper/45";

  return (
    <form
      ref={form}
      onSubmit={onSubmit}
      onChange={(e) => {
        const el = e.target as EventTarget;
        if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) return;
        if (el.name === "interests") setPicked(new FormData(e.currentTarget).getAll("interests").length);
        // clear a field's error as soon as the visitor fixes it
        const name = el.name as Field;
        if (errors[name]) setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== name)));
      }}
      noValidate
      aria-describedby="ws-status"
      className="text-paper"
    >
      <div>
        {step(
          1,
          w.stepLabels[0],
          <div className="grid gap-4 sm:grid-cols-2">
            {text("company", w.company, "text", "organization")}
            {text("name", w.contact, "text", "name")}
            {text("email", w.email, "email", "email")}
            {text("number", w.phone, "tel", "tel")}
          </div>,
        )}

        {step(
          2,
          w.stepLabels[1],
          <div className="grid gap-4 sm:grid-cols-2">
            {select("city", w.city, w.cityPlaceholder, w.cityOptions, EN.cityOptions)}
            {select("business", w.businessType, w.businessPlaceholder, w.businessTypes, EN.businessTypes)}
          </div>,
        )}

        {step(
          3,
          w.stepLabels[2],
          <div className="space-y-7">
            <fieldset aria-describedby={errors.interests ? "ws-interests-err" : "ws-interests-hint"}>
              <legend className="text-sm font-medium">
                {w.interests} * <span id="ws-interests-hint" className="font-normal text-paper/50">· {w.interestsHint}</span>
              </legend>
              <p className={cn(groupLabel, "mt-4")}>{w.categoriesLabel}</p>
              <div className="flex flex-wrap gap-2">{w.interestOptions.map((o, i) => pill("checkbox", "interests", EN.interestOptions[i], o))}</div>
              <p className={cn(groupLabel, "mt-5")}>{w.brandsLabel}</p>
              <div className="flex flex-wrap gap-2">
                {BRAND_NAMES.map((b) => pill("checkbox", "interests", b, brandName(b, locale)))}
              </div>
              {errors.interests && (
                <p id="ws-interests-err" className={errCls}>
                  {errors.interests}
                </p>
              )}
            </fieldset>

            <fieldset aria-describedby={errors.quantity ? "ws-quantity-err" : undefined}>
              <legend className="text-sm font-medium">{w.quantity} *</legend>
              <div className="mt-3 flex flex-wrap gap-2">{w.quantityOptions.map((o, i) => pill("radio", "quantity", EN.quantityOptions[i], o))}</div>
              {errors.quantity && (
                <p id="ws-quantity-err" className={errCls}>
                  {errors.quantity}
                </p>
              )}
            </fieldset>
          </div>,
          picked > 0 && <span className="shrink-0 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-ink">{w.selected(picked)}</span>,
        )}

        {step(
          4,
          w.stepLabels[3],
          <div className="relative">
            <textarea id="ws-details" name="details" rows={4} placeholder={w.details} className={cn(fieldCls(), "resize-y")} />
            <label htmlFor="ws-details" className={labelCls}>
              {w.details} <span className="opacity-60">{t.common.optional}</span>
            </label>
            <p className="mt-1.5 ps-2 text-xs text-paper/45">{w.detailsPlaceholder}</p>
          </div>,
        )}
      </div>

      {/* submit */}
      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-paper/10 pt-7">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-sun py-2 ps-7 pe-2.5 font-semibold text-ink shadow-[0_18px_40px_-18px_rgb(244_210_60/0.7)] transition-colors duration-500 hover:bg-paper disabled:opacity-60"
        >
          {status === "sending" ? w.sending : w.submit}
          <span className="grid size-8 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-[-45deg] rtl:group-hover:rotate-45">
            {status === "sending" ? (
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-paper/30 border-t-paper" />
            ) : (
              <span className="rtl-flip">→</span>
            )}
          </span>
        </button>
        <div className="space-y-1 text-sm text-paper/55">
          <p>
            {t.form.orCall}{" "}
            <a href={SITE.tollFree.href} dir="ltr" className="font-medium text-paper hover:text-sun">
              {SITE.tollFree.label}
            </a>
          </p>
          <p className="flex items-center gap-1.5 text-xs">
            <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <rect x="3" y="7" width="10" height="7" rx="1.5" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
            </svg>
            {w.privacy}
          </p>
        </div>
      </div>

      <div id="ws-status" aria-live="polite">
        <AnimatePresence mode="wait">
          {status === "sent" && (
            <motion.p
              key="ok"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 flex items-start gap-3 rounded-2xl border border-[#3ecf7a]/30 bg-[#3ecf7a]/10 px-5 py-4 text-[#b9f5d0]"
            >
              <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-[#3ecf7a] text-ink">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3.5 8.5 3 3 6-7" />
                </svg>
              </span>
              {w.sent}
            </motion.p>
          )}
          {status === "error" && (
            <motion.p key="err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 rounded-2xl border border-marker/40 bg-marker/15 px-5 py-4 text-[#ffd0c2]">
              {t.form.failed(SITE.email, SITE.phone.label)}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

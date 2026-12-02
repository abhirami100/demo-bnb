"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { SITE } from "@/data/site";
import { BRANDS } from "@/data/brands";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/I18nProvider";
import { getDict } from "@/i18n";
import {
  EMAIL_RE,
  PHONE_RE,
  cleanPhone,
  errCls,
  inputCls,
  labelCls,
  postToMailer,
  selectCls,
  staticLabelCls,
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
    } catch {
      setStatus("error");
    }
  };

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
          className={cn(inputCls(err), ltr && "rtl:text-right")}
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
          className={selectCls(err)}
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
        <svg viewBox="0 0 16 16" className="pointer-events-none absolute end-5 top-1/2 size-4 -translate-y-1/2 text-ink-mute" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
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

  const chip = (value: string, label: string) => (
    <label key={value} className="cursor-pointer">
      <input type="checkbox" name="interests" value={value} className="peer sr-only" />
      <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm transition-colors duration-300 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-indigo-bright hover:border-ink/40">
        {label}
      </span>
    </label>
  );

  return (
    <form ref={form} onSubmit={onSubmit} noValidate aria-describedby="ws-status">
      <div className="grid gap-4 sm:grid-cols-2">
        {text("company", w.company, "text", "organization")}
        {text("name", w.contact, "text", "name")}
        {text("email", w.email, "email", "email")}
        {text("number", w.phone, "tel", "tel")}
        {select("city", w.city, w.cityPlaceholder, w.cityOptions, EN.cityOptions)}
        {select("business", w.businessType, w.businessPlaceholder, w.businessTypes, EN.businessTypes)}

        <fieldset className="sm:col-span-2" aria-describedby={errors.interests ? "ws-interests-err" : undefined}>
          <legend className="text-sm font-medium">
            {w.interests} * <span className="font-normal text-ink-mute">· {w.interestsHint}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">{w.interestOptions.map((o, i) => chip(EN.interestOptions[i], o))}</div>
          <div dir="ltr" className="mt-2 flex flex-wrap gap-2 rtl:justify-end">
            {BRAND_NAMES.map((b) => chip(b, b))}
          </div>
          {errors.interests && (
            <p id="ws-interests-err" className={errCls}>
              {errors.interests}
            </p>
          )}
        </fieldset>

        {select("quantity", w.quantity, w.quantityPlaceholder, w.quantityOptions, EN.quantityOptions)}
        <div className="relative sm:col-span-2">
          <textarea id="ws-details" name="details" rows={5} placeholder={w.details} className={cn(inputCls(), "resize-y")} />
          <label htmlFor="ws-details" className={labelCls}>
            {w.details} <span className="opacity-60">{t.common.optional}</span>
          </label>
          <p className="mt-1.5 ps-2 text-xs text-ink-mute">{w.detailsPlaceholder}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-indigo py-2 ps-7 pe-2.5 font-medium text-paper transition-colors duration-500 hover:bg-ink disabled:opacity-60"
        >
          {status === "sending" ? w.sending : w.submit}
          <span className="grid size-8 place-items-center rounded-full bg-paper/15 transition-transform duration-500 group-hover:rotate-[-45deg] rtl:group-hover:rotate-45">
            <span className="rtl-flip">→</span>
          </span>
        </button>
        <p className="text-sm text-ink-mute">
          {t.form.orCall}{" "}
          <a href={SITE.tollFree.href} dir="ltr" className="font-medium text-ink hover:text-indigo">
            {SITE.tollFree.label}
          </a>
        </p>
      </div>

      <div id="ws-status" aria-live="polite" className="mt-4 min-h-6">
        <AnimatePresence mode="wait">
          {status === "sent" && (
            <motion.p key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-[#e6f6ec] px-5 py-4 text-[#145c32]">
              {w.sent}
            </motion.p>
          )}
          {status === "error" && (
            <motion.p key="err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-marker/10 px-5 py-4 text-[#9a2a12]">
              {t.form.failed(SITE.email, SITE.phone.label)}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

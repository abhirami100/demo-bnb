"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/data/site";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/I18nProvider";
import { EMAIL_RE, FORM_ENDPOINTS, HONEYPOT, PHONE_RE, cleanPhone, errCls, phoneInputProps, inputCls, labelCls, postForm } from "./fields";

type Status = "idle" | "sending" | "sent" | "error";
type Field = "name" | "email" | "number" | "message";
type Errors = Partial<Record<Field, string>>;

/**
 * Contact Us form → POST /api/contact/ (src/app/api/contact/route.ts), which emails the BnB inbox and
 * sends the visitor a confirmation in the page language through Elastic Email.
 */
export function ContactForm() {
  const { t, locale } = useI18n();
  const f = t.form;
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [prefill, setPrefill] = useState("");

  const FIELDS = [
    { name: "name", label: f.name, type: "text", autoComplete: "name", required: true },
    { name: "company", label: f.company, type: "text", autoComplete: "organization", required: false },
    { name: "email", label: f.email, type: "email", autoComplete: "email", required: true },
    { name: "number", label: f.phone, type: "tel", autoComplete: "tel", required: true },
  ] as const;

  function validate(data: FormData): Errors {
    const e: Errors = {};
    if (!String(data.get("name") ?? "").trim()) e.name = f.errName;
    const email = String(data.get("email") ?? "").trim();
    if (!email) e.email = f.errEmail;
    else if (!EMAIL_RE.test(email)) e.email = f.errEmailInvalid;
    const phone = cleanPhone(String(data.get("number") ?? ""));
    if (!phone) e.number = f.errPhone;
    else if (!PHONE_RE.test(phone)) e.number = f.errPhoneInvalid;
    if (!String(data.get("message") ?? "").trim()) e.message = f.errMessage;
    return e;
  }

  // "Enquire" links from brand / product pages and the promo banner pre-fill the message.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const brand = q.get("brand");
    const product = q.get("product");
    const promo = q.get("promo");
    if (product) setPrefill(f.prefillProduct(product));
    else if (brand) setPrefill(f.prefillBrand(brand));
    else if (promo) setPrefill(f.prefillPromo(promo));
  }, [f]);

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      ev.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const fields: Record<string, string> = {};
      data.forEach((v, k) => (fields[k] = String(v)));
      await postForm(FORM_ENDPOINTS.contact, { ...fields, locale });
      setStatus("sent");
      form.current?.reset();
      setPrefill("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="relative" aria-describedby="form-status">
      <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -start-[9999px] size-px opacity-0" />
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((fd) => {
          const err = errors[fd.name as Field];
          return (
            <div key={fd.name} className="relative">
              <input
                id={fd.name}
                name={fd.name}
                type={fd.type}
                autoComplete={fd.autoComplete}
                placeholder={fd.label}
                required={fd.required}
                {...(fd.type === "tel" ? phoneInputProps : {})}
                dir={fd.type === "email" || fd.type === "tel" ? "ltr" : undefined}
                aria-invalid={!!err}
                aria-describedby={err ? `${fd.name}-err` : undefined}
                className={cn(inputCls(err), (fd.type === "email" || fd.type === "tel") && "rtl:text-right")}
              />
              <label htmlFor={fd.name} className={labelCls}>
                {fd.label}
                {!fd.required && <span className="ms-1 opacity-60">{t.common.optional}</span>}
              </label>
              {err && (
                <p id={`${fd.name}-err`} className={errCls}>
                  {err}
                </p>
              )}
            </div>
          );
        })}
        <div className="relative sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={6}
            placeholder={f.message}
            required
            defaultValue={prefill}
            key={prefill}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-err" : undefined}
            className={cn(inputCls(errors.message), "resize-y")}
          />
          <label htmlFor="message" className={labelCls}>
            {f.message}
          </label>
          {errors.message && (
            <p id="message-err" className={errCls}>
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-ink py-2 ps-7 pe-2.5 font-medium text-paper transition-colors duration-500 hover:bg-indigo disabled:opacity-60"
        >
          {status === "sending" ? f.sending : f.send}
          <span className="grid size-8 place-items-center rounded-full bg-paper/15 transition-transform duration-500 group-hover:rotate-[-45deg] rtl:group-hover:rotate-45">
            <span className="rtl-flip">→</span>
          </span>
        </button>
        <p className="text-sm text-ink-mute">
          {f.orCall}{" "}
          <a href={SITE.phone.href} dir="ltr" className="font-medium text-ink hover:text-indigo">
            {SITE.phone.label}
          </a>
        </p>
      </div>

      <div id="form-status" aria-live="polite" className="mt-4 min-h-6">
        <AnimatePresence mode="wait">
          {status === "sent" && (
            <motion.p key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-[#e6f6ec] px-5 py-4 text-[#145c32]">
              {f.sent}
            </motion.p>
          )}
          {status === "error" && (
            <motion.p key="err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-marker/10 px-5 py-4 text-[#9a2a12]">
              {f.failed(SITE.email, SITE.phone.label)}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

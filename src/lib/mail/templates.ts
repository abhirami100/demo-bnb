import { SITE } from "@/data/site";
import { button, detailsTable, esc, layout, p, type Row } from "./layout";

/**
 * One template pair per website form: a notification to the BnB inbox and an auto-reply to the visitor.
 *   contact        → /contact-us/       (ContactForm)
 *   wholesale      → /wholesale/        (WholesaleForm source="wholesale")
 *   rfq            → /request-quote/    (WholesaleForm source="rfq")
 * Auto-replies follow the language of the page the visitor used (English / Arabic).
 */
export type Locale = "en" | "ar";
export type Mail = { subject: string; html: string; text: string };

export type ContactData = { name: string; company: string; email: string; number: string; message: string; page: string; locale: Locale };

export type WholesaleSource = "wholesale" | "rfq";
export type WholesaleData = {
  source: WholesaleSource;
  name: string;
  company: string;
  email: string;
  number: string;
  city: string;
  business: string;
  interests: string[];
  quantity: string;
  details: string;
  page: string;
  locale: Locale;
};

const FORM_NAME: Record<"contact" | WholesaleSource, string> = {
  contact: "Contact form",
  wholesale: "Wholesale enquiry",
  rfq: "Request a quote",
};

const langLabel = (l: Locale) => (l === "ar" ? "Arabic site" : "English site");

/** Plain-text version of a details table (for mail clients without HTML). */
const toText = (rows: Row[]) =>
  rows
    .filter((r) => r.value)
    .map((r) => `${r.label}: ${r.value}`)
    .join("\n");

/* ------------------------------------------------------------------ contact */

export function contactNotification(d: ContactData, origin: string): Mail {
  const rows: Row[] = [
    { label: "Name", value: d.name },
    { label: "Company", value: d.company },
    { label: "Email", value: d.email, href: `mailto:${d.email}` },
    { label: "Phone", value: d.number, href: `tel:${d.number}` },
    { label: "Message", value: d.message },
    { label: "Sent from", value: `${d.page} (${langLabel(d.locale)})` },
  ];
  return {
    subject: `Website enquiry from ${d.name}${d.company ? ` – ${d.company}` : ""}`,
    html: layout({
      origin,
      title: "New website enquiry",
      badge: FORM_NAME.contact,
      body: p("A visitor sent a message through the contact form. Reply to this email to answer them directly.") + detailsTable(rows),
    }),
    text: `New website enquiry (${FORM_NAME.contact})\n\n${toText(rows)}`,
  };
}

const CONTACT_REPLY = {
  en: {
    subject: `We’ve received your message – ${SITE.name}`,
    title: "Thank you for contacting us",
    hello: (n: string) => `Dear <strong>${esc(n)}</strong>,`,
    body: `Thank you for reaching out to <strong>${esc(SITE.name)}</strong>. We have received your message and our team will get back to you shortly.`,
    yours: "Your message",
    labels: { name: "Name", company: "Company", email: "Email", phone: "Phone", message: "Message" },
    cta: "Browse our brands",
    sign: "Best regards,<br><strong>BnB Group Customer Care</strong>",
    note: "This is an automatic confirmation. Please do not reply to this email.",
  },
  ar: {
    subject: `تم استلام رسالتك – مجموعة BnB`,
    title: "شكرًا لتواصلك معنا",
    hello: (n: string) => `عزيزي/عزيزتي <strong>${esc(n)}</strong>،`,
    body: "شكرًا لتواصلك مع <strong>مجموعة BnB</strong>. لقد استلمنا رسالتك وسيتواصل معك فريقنا قريبًا.",
    yours: "رسالتك",
    labels: { name: "الاسم", company: "الشركة", email: "البريد الإلكتروني", phone: "الهاتف", message: "الرسالة" },
    cta: "تصفح علاماتنا التجارية",
    sign: "مع أطيب التحيات،<br><strong>فريق خدمة العملاء – مجموعة BnB</strong>",
    note: "هذه رسالة تأكيد تلقائية، يُرجى عدم الرد عليها.",
  },
} as const;

export function contactAutoReply(d: ContactData, origin: string): Mail {
  const c = CONTACT_REPLY[d.locale];
  const dir = d.locale === "ar" ? "rtl" : "ltr";
  const rows: Row[] = [
    { label: c.labels.name, value: d.name },
    { label: c.labels.company, value: d.company },
    { label: c.labels.email, value: d.email },
    { label: c.labels.phone, value: d.number },
    { label: c.labels.message, value: d.message },
  ];
  const brandsUrl = `${origin}${d.locale === "ar" ? "/ar" : ""}/brand/`;
  return {
    subject: c.subject,
    html: layout({
      origin,
      dir,
      lang: d.locale,
      title: c.title,
      footerNote: c.note,
      body:
        p(c.hello(d.name)) +
        p(c.body) +
        `<p style="margin:24px 0 8px;font-size:12px;font-weight:700;color:#12154d;text-transform:uppercase;">${esc(c.yours)}</p>` +
        detailsTable(rows, dir) +
        `<div style="margin:28px 0 24px;">${button(c.cta, brandsUrl)}</div>` +
        p(c.sign),
    }),
    text: `${c.title}\n\n${toText(rows)}\n\n${brandsUrl}`,
  };
}

/* ------------------------------------------------- wholesale / request a quote */

function wholesaleRows(d: WholesaleData): Row[] {
  return [
    { label: "Company", value: d.company },
    { label: "Contact person", value: d.name },
    { label: "Email", value: d.email, href: `mailto:${d.email}` },
    { label: "Phone", value: d.number, href: `tel:${d.number}` },
    { label: "City", value: d.city },
    { label: "Business type", value: d.business },
    { label: "Interested in", value: d.interests.join(", ") },
    { label: "Estimated quantity", value: d.quantity },
    { label: "Details", value: d.details },
    { label: "Sent from", value: `${d.page} (${langLabel(d.locale)})` },
  ];
}

export function wholesaleNotification(d: WholesaleData, origin: string): Mail {
  const rows = wholesaleRows(d);
  const isRfq = d.source === "rfq";
  const interests = d.interests.map((i) => `<span style="display:inline-block;margin:0 4px 4px 0;padding:3px 10px;border-radius:999px;background:#e9e5db;font-size:13px;">${esc(i)}</span>`).join("");
  return {
    subject: `${isRfq ? "Quote request" : "Wholesale enquiry"}: ${d.company} (${d.city})`,
    html: layout({
      origin,
      title: isRfq ? "New quotation request" : "New wholesale enquiry",
      badge: FORM_NAME[d.source],
      body:
        p(
          isRfq
            ? "A business asked for a quotation through the Request a Quote page. Reply to this email to send the quote."
            : "A business sent a wholesale enquiry through the Wholesale page. Reply to this email to follow up.",
        ) +
        detailsTable(rows.map((r) => (r.label === "Interested in" ? { ...r, value: interests, html: true } : r))),
    }),
    text: `${FORM_NAME[d.source]}\n\n${toText(rows)}`,
  };
}

const WHOLESALE_REPLY = {
  en: {
    subject: { wholesale: `We’ve received your wholesale enquiry – ${SITE.name}`, rfq: `We’ve received your quotation request – ${SITE.name}` },
    title: { wholesale: "Thank you for your wholesale enquiry", rfq: "Thank you for your quotation request" },
    hello: (n: string) => `Dear <strong>${esc(n)}</strong>,`,
    body: {
      wholesale: `Thank you for your interest in buying wholesale from <strong>${esc(SITE.name)}</strong>. Our sales team is reviewing your requirements and will contact you shortly with prices and availability.`,
      rfq: `Thank you for requesting a quotation from <strong>${esc(SITE.name)}</strong>. Our sales team is preparing your quote and will contact you shortly.`,
    },
    yours: "Your request",
    labels: { company: "Company", city: "City", business: "Business type", interests: "Interested in", quantity: "Estimated quantity", details: "Details" },
    call: (n: string) => `Need it urgently? Call us on <a href="tel:${esc(n.replace(/\s/g, ""))}" style="color:#2b3194;" dir="ltr">${esc(n)}</a>.`,
    sign: "Best regards,<br><strong>BnB Group Sales Team</strong>",
    note: "This is an automatic confirmation. Please do not reply to this email.",
  },
  ar: {
    subject: { wholesale: "تم استلام طلبك للشراء بالجملة – مجموعة BnB", rfq: "تم استلام طلب عرض السعر – مجموعة BnB" },
    title: { wholesale: "شكرًا لطلبك للشراء بالجملة", rfq: "شكرًا لطلب عرض السعر" },
    hello: (n: string) => `عزيزي/عزيزتي <strong>${esc(n)}</strong>،`,
    body: {
      wholesale: "شكرًا لاهتمامك بالشراء بالجملة من <strong>مجموعة BnB</strong>. يراجع فريق المبيعات متطلباتك وسيتواصل معك قريبًا بالأسعار والتوفر.",
      rfq: "شكرًا لطلبك عرض سعر من <strong>مجموعة BnB</strong>. يعمل فريق المبيعات على إعداد عرض السعر وسيتواصل معك قريبًا.",
    },
    yours: "تفاصيل طلبك",
    labels: { company: "الشركة", city: "المدينة", business: "نوع النشاط", interests: "مهتم بـ", quantity: "الكمية التقديرية", details: "التفاصيل" },
    call: (n: string) => `هل تحتاجه بشكل عاجل؟ اتصل بنا على <a href="tel:${esc(n.replace(/\s/g, ""))}" style="color:#2b3194;" dir="ltr">${esc(n)}</a>.`,
    sign: "مع أطيب التحيات،<br><strong>فريق المبيعات – مجموعة BnB</strong>",
    note: "هذه رسالة تأكيد تلقائية، يُرجى عدم الرد عليها.",
  },
} as const;

export function wholesaleAutoReply(d: WholesaleData, origin: string): Mail {
  const c = WHOLESALE_REPLY[d.locale];
  const dir = d.locale === "ar" ? "rtl" : "ltr";
  // Option values are English (so the sales inbox reads the same); the visitor sees what they picked.
  const rows: Row[] = [
    { label: c.labels.company, value: d.company },
    { label: c.labels.city, value: d.city },
    { label: c.labels.business, value: d.business },
    { label: c.labels.interests, value: d.interests.join(", ") },
    { label: c.labels.quantity, value: d.quantity },
    { label: c.labels.details, value: d.details },
  ];
  return {
    subject: c.subject[d.source],
    html: layout({
      origin,
      dir,
      lang: d.locale,
      title: c.title[d.source],
      footerNote: c.note,
      body:
        p(c.hello(d.name)) +
        p(c.body[d.source]) +
        `<p style="margin:24px 0 8px;font-size:12px;font-weight:700;color:#12154d;text-transform:uppercase;">${esc(c.yours)}</p>` +
        detailsTable(rows, dir) +
        `<div style="margin:24px 0;">${p(c.call(SITE.tollFree.label))}</div>` +
        p(c.sign),
    }),
    text: `${c.title[d.source]}\n\n${toText(rows)}`,
  };
}


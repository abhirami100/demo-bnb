import { createTransport, type Transporter } from "nodemailer";
import { SITE } from "@/data/site";

/**
 * Elastic Email over SMTP. Everything comes from environment variables so the same build runs on
 * Vercel (Project → Settings → Environment Variables) and Cloudways (Application → .env / env settings).
 * See .env.example for the full list.
 */
export type MailConfig = {
  /** Verified sender in Elastic Email, e.g. "BnB Group <no-reply@bnbgroup.org>". */
  from: string;
  /** Inbox that receives contact-form enquiries. */
  contactTo: string;
  /** Inbox that receives wholesale / request-a-quote enquiries. */
  salesTo: string;
};

let transporter: Transporter | null = null;

export function mailConfig(): MailConfig {
  const from = process.env.MAIL_FROM;
  if (!from) throw new Error("MAIL_FROM is not set");
  const contactTo = process.env.MAIL_TO_CONTACT || SITE.email;
  return { from, contactTo, salesTo: process.env.MAIL_TO_SALES || contactTo };
}

export function getTransport(): Transporter {
  if (transporter) return transporter;
  const user = process.env.ELASTIC_EMAIL_SMTP_USER;
  const pass = process.env.ELASTIC_EMAIL_SMTP_PASSWORD;
  if (!user || !pass) throw new Error("ELASTIC_EMAIL_SMTP_USER / ELASTIC_EMAIL_SMTP_PASSWORD are not set");
  const port = Number(process.env.ELASTIC_EMAIL_SMTP_PORT || 587);
  transporter = createTransport({
    host: process.env.ELASTIC_EMAIL_SMTP_HOST || "smtp.elasticemail.com",
    port,
    secure: port === 465, // 587 / 2525 upgrade with STARTTLS
    auth: { user, pass },
  });
  return transporter;
}

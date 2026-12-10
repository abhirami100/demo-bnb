import { createTransport, type Transporter } from "nodemailer";
import { SITE } from "@/data/site";

/**
 * Elastic Email over SMTP. Everything comes from environment variables
 * (the server's environment, or a .env file next to package.json).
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
  transporter = createTransport({
    host: "smtp.elasticemail.com",
    port: 587,
    secure: false, // 587 upgrades with STARTTLS
    auth: { user, pass },
  });
  return transporter;
}

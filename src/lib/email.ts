import { Resend } from "resend";
import { escapeHtml, singleLine } from "@/lib/html";

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

const DEFAULT_FROM = "Portfolio Contact <onboarding@resend.dev>";

let client: Resend | null = null;

/** Created on first use so importing this module never fails (e.g. during `next build`). */
function getClient(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("Missing environment variable: RESEND_API_KEY");
  client ??= new Resend(key);
  return client;
}

export async function sendContactEmail({ name, email, message }: ContactPayload) {
  const to = process.env.CONTACT_TO_EMAIL;
  if (!to) throw new Error("Missing environment variable: CONTACT_TO_EMAIL");
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;

  const safeName = escapeHtml(singleLine(name));
  const safeEmail = escapeHtml(singleLine(email));
  const safeMessage = escapeHtml(message);

  const { error } = await getClient().emails.send({
    from,
    to,
    replyTo: singleLine(email),
    subject: `Portfolio message from ${singleLine(name).slice(0, 80)}`,
    html: `
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap">${safeMessage}</p>
    `,
    text: `Name: ${singleLine(name)}\nEmail: ${singleLine(email)}\n\n${message}`,
  });

  // Resend reports failures through `error` instead of throwing.
  if (error) throw new Error(`Resend failed: ${error.message}`);

  return { ok: true as const };
}

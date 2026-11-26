/**
 * Email via Resend (same approach as the Ops Portal: plain fetch, no npm package).
 * Env (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY        your Resend key
 *   CERTIFLAME_FROM       verified sender, e.g. "certiFLAME <hello@certiflame.co.za>"
 *   CERTIFLAME_INBOX      where enquiries and leads go, e.g. sales@panelandpane.co.za
 */
export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CERTIFLAME_FROM && process.env.CERTIFLAME_INBOX);
}

export type Attachment = { filename: string; content: string }; // base64

export async function sendEmail(opts: {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: Attachment[];
}) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CERTIFLAME_FROM,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      reply_to: opts.replyTo,
      attachments: opts.attachments,
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Resend ${res.status}: ${text.slice(0, 300)}`);
  }
}

export function esc(v: unknown) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function table(rows: [string, unknown][]) {
  return `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#6B7079;vertical-align:top">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v) || "—"}</td></tr>`,
    )
    .join("")}</table>`;
}

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

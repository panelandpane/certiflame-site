import { emailConfigured, isEmail, sendEmail, table } from "@/lib/email";


const MAX_FILE = 4 * 1024 * 1024; // Vercel limits request bodies to ~4.5 MB

export async function POST(req: Request) {
  const form = await req.formData();
  if (form.get("website")) return Response.json({ ok: true }); // honeypot: bot

  const name = String(form.get("name") || "").trim();
  const email = String(form.get("email") || "").trim();
  const message = String(form.get("message") || "").trim();
  if (!name || !isEmail(email) || !message) {
    return Response.json({ error: "Please fill in your name, a valid email and your message." }, { status: 400 });
  }
  if (!emailConfigured()) {
    return Response.json(
      { error: `Our form isn’t connected yet. Please email or phone us directly.` },
      { status: 501 },
    );
  }

  const attachments = [];
  const file = form.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE) return Response.json({ error: "That file is over 4 MB." }, { status: 413 });
    attachments.push({ filename: file.name, content: Buffer.from(await file.arrayBuffer()).toString("base64") });
  }

  const topic = String(form.get("topic") || "A quote for fire doors");
  try {
    await sendEmail({
      to: process.env.CERTIFLAME_INBOX!,
      replyTo: email,
      subject: `certiFLAME: ${topic} from ${name}${form.get("company") ? ` (${form.get("company")})` : ""}`,
      html:
        `<h2 style="font-family:Arial,sans-serif">New website enquiry</h2>` +
        table([
          ["Topic", topic],
          ["Name", name],
          ["Company", form.get("company")],
          ["Email", email],
          ["Phone", form.get("phone")],
          ["Role", form.get("role")],
          ["Project location", form.get("location")],
          ["Message", message],
          ["Attachment", attachments[0]?.filename],
        ]),
      attachments,
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "We couldn’t send that just now. Please email or phone us." }, { status: 502 });
  }
}

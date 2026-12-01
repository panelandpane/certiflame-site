import { emailConfigured, esc, isEmail, sendEmail, table } from "@/lib/email";
import { site } from "@/lib/site";


export async function POST(req: Request) {
  const form = await req.formData();
  if (form.get("website")) return Response.json({ ok: true });

  const name = String(form.get("name") || "").trim();
  const email = String(form.get("email") || "").trim();
  if (!name || !isEmail(email)) {
    return Response.json({ error: "Please give your name and a valid email." }, { status: 400 });
  }
  // Without email set up we still let people download, so the ad spend isn't wasted.
  if (!emailConfigured()) return Response.json({ ok: true, emailed: false });

  const origin = new URL(req.url).origin;
  const pdf = `${origin}${site.checklistPdf}`;
  try {
    await Promise.all([
      sendEmail({
        to: process.env.CERTIFLAME_INBOX!,
        replyTo: email,
        subject: `certiFLAME lead: checklist downloaded by ${name}`,
        html:
          `<h2 style="font-family:Arial,sans-serif">Checklist download</h2>` +
          table([
            ["Name", name],
            ["Email", email],
            ["Company", form.get("company")],
            ["Role", form.get("role")],
            ["Wants updates", form.get("optin") ? "Yes" : "No"],
          ]),
      }),
      sendEmail({
        to: email,
        subject: "Your fire door checklist from certiFLAME",
        html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#17191D">
<p>Hi ${esc(name.split(" ")[0])},</p>
<p>Thanks for downloading <b>The fire door checklist</b>. Here’s your copy:</p>
<p><a href="${pdf}" style="background:#D9381E;color:#fff;padding:12px 20px;border-radius:4px;text-decoration:none;font-weight:bold">Download the PDF</a></p>
<p>If you have a door schedule you’d like priced against tested specifications, just reply to this email.</p>
<p>certiFLAME by Panel &amp; Pane Joinery <img src="${site.url}/pp-emblem-ink.png" alt="Panel &amp; Pane Joinery logo" width="20" height="20" style="vertical-align:middle;border:0"><br>${esc(site.phone)}</p></div>`,
      }),
    ]);
    return Response.json({ ok: true, emailed: true });
  } catch (e) {
    console.error(e);
    return Response.json({ ok: true, emailed: false });
  }
}

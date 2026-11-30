/**
 * Door verification: looks a serial up in the Supabase table `certiflame_doors`.
 * Runs on the server with the SERVICE ROLE key, so the table can keep Row Level
 * Security ON with no public policies: nobody can read or edit it from a browser.
 * Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (server-only, never NEXT_PUBLIC_).
 */

const FIELDS =
  "serial,range,rating,door_type,test_report,test_house,report_url,manufactured_on,project,door_ref";

export async function GET(req: Request) {
  const serial = (new URL(req.url).searchParams.get("serial") || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!/^[A-Z0-9-]{3,32}$/.test(serial)) {
    return Response.json({ error: "That doesn’t look like a certiFLAME serial number." }, { status: 400 });
  }
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return Response.json({ error: "Door verification isn’t switched on yet. Please contact us." }, { status: 501 });
  }
  const res = await fetch(
    `${url}/rest/v1/certiflame_doors?select=${FIELDS}&serial=eq.${encodeURIComponent(serial)}&is_active=eq.true&limit=1`,
    {
      // New-style keys (sb_secret_...) go in the apikey header only;
      // legacy JWT keys (eyJ...) also need the Authorization header.
      headers: key.startsWith("sb_") ? { apikey: key } : { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
    },
  );
  if (!res.ok) {
    console.error("verify lookup failed", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "Verification is unavailable right now." }, { status: 502 });
  }
  const rows = await res.json();
  if (!rows.length) return Response.json({ found: false }, { status: 404 });
  return Response.json({ found: true, door: rows[0] });
}

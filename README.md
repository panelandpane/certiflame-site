# certiFLAME website

The public website for **certiFLAME by Panel & Pane Joinery**: certified fire doors for South Africa.
Next.js 16 + Tailwind v4, the same setup as the Ops Portal. Deploys to Vercel.

## Where things are

| What | File |
|---|---|
| **All text you'll need to change** (phone, email, addresses, ratings, report numbers, finishes) | `lib/site.ts` |
| Homepage | `app/page.tsx` |
| SANS and EN range pages (both use one template) | `components/RangePage.tsx` + data in `lib/site.ts` |
| Verify a door | `app/verify/page.tsx`, `components/VerifyForm.tsx`, `app/api/verify/route.ts` |
| About & contact | `app/contact/page.tsx` |
| Checklist download page | `app/fire-door-checklist/page.tsx` |
| The checklist PDF itself | `public/certiflame-fire-door-checklist.pdf` |
| Colours and fonts | `app/globals.css`, `app/fonts/` |
| Database table for door serials | `supabase/certiflame-doors.sql` |

Anything in **[SQUARE BRACKETS]** is a placeholder. Search the project for `[` to find them all.

## Run it on your PC

```powershell
cd C:\Dev\certiflame-site
npm install
copy .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Go live (step by step)

1. **GitHub:** create a new **private** repo called `certiflame-site`, then in the project folder:
   ```powershell
   git init -b main
   git add -A
   git commit -m "certiFLAME website"
   git remote add origin https://github.com/easybarn/certiflame-site.git
   git push -u origin main
   ```
2. **Vercel:** Add New → Project → import `certiflame-site` → Deploy. (No special settings.)
3. **Database:** in Supabase → SQL editor, paste all of `supabase/certiflame-doors.sql` and Run.
   It creates the `certiflame_doors` table and a test door `CF-TEST01`.
   ⚠️ Unlike the Ops Portal tables, **leave Row Level Security ON** for this one. The website reads
   it server-side with the service role key, so the public can't read or change it.
4. **Vercel → Settings → Environment Variables** (then Redeploy):
   - `SUPABASE_URL`: `https://fbesllplppkjtccstpeg.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY`: Supabase → Project Settings → API → `service_role` key. **Secret: never put it in a `NEXT_PUBLIC_` variable.**
   - `RESEND_API_KEY`: your Resend key
   - `CERTIFLAME_FROM`: e.g. `certiFLAME <hello@certiflame.co.za>` (the domain must be verified in Resend)
   - `CERTIFLAME_INBOX`: where enquiries and checklist leads should go
5. **Domain:** Vercel → Settings → Domains → add `certiflame.co.za` and `www.certiflame.co.za`, and set the DNS
   records it shows you at your domain registrar. If the domain is different, also change `url` in `lib/site.ts`.
6. **Test:** send yourself an enquiry, download the checklist, and verify `CF-TEST01`.
   Then delete the test door in Supabase.

## Google Ads (when the Ads account is ready)

Create two conversion actions in Google Ads ("Quote request" and "Checklist download"), then add in Vercel:
`NEXT_PUBLIC_GADS_ID` (e.g. `AW-123456789`), `NEXT_PUBLIC_GADS_QUOTE_LABEL`, `NEXT_PUBLIC_GADS_GUIDE_LABEL`.
Until these are set, no tracking code loads at all.

## Adding doors to the register

Every door that leaves the factory needs a row in `certiflame_doors` (serial, range, rating, door type, test report,
manufactured date, project, door number). For now add them in the Supabase table editor. The plan is to create them
automatically from the Ops Portal when doors are produced (the `product_code` column is there for that link).

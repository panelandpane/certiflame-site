import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: "FD30 Fire Doors for BS Specifications | certiFLAME" },
  description:
    "Two Kiwa-assessed FD30 timber fire door lines made in South Africa: FD30 Classic moulded doors to BS 476-22, and FD30 Shaker & Grooved tested to BS EN 1634-1.",
};

const rows: [string, string, string][] = [
  ["Designs", "12 moulded designs: panelled (arched or straight), 5PV, Ladder, Flat, Textured, Ripple", "Shaker Panel (incl. mock rails, raised & fielded) and Flush Grooved (16 patterns or custom)"],
  ["Configurations", "Single and double doors", "Single doors"],
  ["Rating", "FD30 to BS 476-22 (30 min integrity)", "E30 to BS EN 1634-1, the FD30 equivalent (30 min integrity)"],
  ["Fire from", "Either side", "Either side"],
  ["Max leaf size", "Single 2040 × 941 or 2073 × 926 mm; double 1981 × 838 mm per leaf", "Shaker 2141 × 925 mm; Grooved 2346 × 965 or 2128 × 1063 mm"],
  ["Evidence", "Kiwa PAR/25001/01, valid to June 2029", "CFR2506271 test + Kiwa PAR/25942/01, valid to April 2031"],
  ["UK acceptance", "BS 476-22 accepted for fire doors in England until September 2029", "EN 1634-1 evidence stays accepted after 2029"],
];

export default function Page() {
  return (
    <>
      <section className="border-t border-[#2A2D33] bg-char text-ash">
        <Container className="pt-16 pb-20">
          <nav aria-label="Breadcrumb" className="text-sm text-[#9A9EA6]">
            <Link href="/" className="text-[#9A9EA6]">Home</Link> / Fire doors / FD30 / BS doors
          </nav>
          <div className="mt-7">
            <Eyebrow tone="ember">For BS / UK specifications</Eyebrow>
          </div>
          <h1 className="mt-3.5 max-w-[860px] text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[56px]">
            FD30 fire doors, in two assessed lines
          </h1>
          <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-mist">
            Timber fire doors made in South Africa for projects specified to British Standards. Each line is covered by
            its own Kiwa field of application, and we only sell what that evidence covers.
          </p>
        </Container>
      </section>

      <Container className="flex flex-wrap gap-6 pt-20 pb-10">
        <div className="flex flex-[1_1_420px] flex-col gap-4 rounded-md bg-white p-10">
          <Eyebrow>BS 476-22</Eyebrow>
          <h2 className="text-[32px] font-extrabold tracking-[-0.02em]">FD30 Classic</h2>
          <p className="text-[17px] leading-relaxed text-ink-2">
            Moulded panel doors, single or double, in timber or MDF frames. The familiar look for housing, hotels and
            refurbishments.
          </p>
          <Link href="/fire-doors/fd30-classic" className="mt-auto font-bold text-flame no-underline hover:underline">
            See FD30 Classic →
          </Link>
        </div>
        <div className="flex flex-[1_1_420px] flex-col gap-4 rounded-md bg-char p-10 text-ash">
          <Eyebrow tone="ember">BS EN 1634-1</Eyebrow>
          <h2 className="text-[32px] font-extrabold tracking-[-0.02em]">FD30 Shaker &amp; Grooved</h2>
          <p className="text-[17px] leading-relaxed text-mist">
            Shaker Panel and Flush Grooved doorsets, UK-tested to the European standard: the longer-life choice for UK
            specifications after 2029.
          </p>
          <Link href="/fire-doors/fd30-shaker-grooved" className="mt-auto font-bold text-ember no-underline hover:underline">
            See FD30 Shaker &amp; Grooved →
          </Link>
        </div>
      </Container>

      <Container className="py-10">
        <h2 className="text-4xl font-extrabold tracking-[-0.02em]">Side by side</h2>
        <div className="mt-7 overflow-x-auto rounded-md bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-char text-ash">
                <th scope="col" className="px-5 py-3.5 font-bold"><span className="sr-only">Feature</span></th>
                <th scope="col" className="px-5 py-3.5 font-bold">FD30 Classic</th>
                <th scope="col" className="px-5 py-3.5 font-bold">FD30 Shaker &amp; Grooved</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([k, a, b]) => (
                <tr key={k} className="border-t border-line align-top">
                  <th scope="row" className="px-5 py-4 font-bold">{k}</th>
                  <td className="px-5 py-4">{a}</td>
                  <td className="px-5 py-4">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>

      <Container className="pt-6 pb-20">
        <div className="flex items-start gap-4 rounded-md border-[1.5px] border-flame bg-white px-7 py-6">
          <div className="text-lg font-extrabold text-flame" aria-hidden="true">!</div>
          <p className="leading-relaxed">
            <b>Building in South Africa?</b> FD30 is an integrity rating. It is not a substitute for SANS 1253 Class E,
            which also needs 30 minutes’ insulation. For local building plans, use our{" "}
            <Link href="/fire-doors/sans-1253" className="text-flame">SANS 1253 range</Link>, or get your fire
            engineer’s acceptance for an FD30 door.
          </p>
        </div>
      </Container>

      <section className="bg-flame text-white">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-14">
          <h2 className="text-[32px] font-extrabold tracking-[-0.02em]">Send us your door schedule</h2>
          <ButtonLink href="/contact" variant="dark">Request a quote</ButtonLink>
        </Container>
      </section>
    </>
  );
}

import Link from "next/link";
import type { Range } from "@/lib/site";
import { ButtonLink, Container, Eyebrow } from "./ui";

const defaultIncluded = [
  "Fire door leaf, built to the tested specification",
  "Matching tested frame, pre-hung",
  "Hinges, seals and self-closer as listed in the test report",
  "Permanent door-edge label with a unique serial",
  "certiFLAME data sheet and installation instructions",
];

export default function RangePage({ range }: { range: Range }) {
  return (
    <>
      <section className="border-t border-[#2A2D33] bg-char text-ash">
        <Container className="pt-16 pb-20">
          <nav aria-label="Breadcrumb" className="text-sm text-[#9A9EA6]">
            <Link href="/" className="text-[#9A9EA6]">Home</Link> / Fire doors /{" "}
            {range.slug !== "sans-1253" && (<><Link href="/fire-doors/fd30" className="text-[#9A9EA6]">FD30 / BS</Link> / </>)}
            {range.navLabel}
          </nav>
          <div className="mt-7">
            <Eyebrow tone="ember">{range.eyebrow}</Eyebrow>
          </div>
          <h1 className="mt-3.5 max-w-[860px] text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[56px]">
            {range.title}
          </h1>
          <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-mist">{range.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <ButtonLink href="/contact">Request a quote</ButtonLink>
            <ButtonLink href="#docs" variant="outline-light">Data sheets &amp; test reports</ButtonLink>
          </div>
        </Container>
      </section>

      <Container className="pt-20 pb-10">
        <h2 className="text-4xl font-extrabold tracking-[-0.02em]">The range</h2>
        <p className="mt-3 text-[17px] text-ink-2">
          {range.listNote ?? "Every configuration below was tested as built. We only sell what’s on this list."}
        </p>
        <div className="mt-7 overflow-x-auto rounded-md bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-char text-ash">
                {["Door type", range.ratingHeader, "Leaf thickness", "Max leaf size", range.reportHeader].map((h) => (
                  <th key={h} scope="col" className="px-5 py-3.5 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {range.rows.map((r) => (
                <tr key={r.type} className="border-t border-line">
                  <th scope="row" className="px-5 py-4 font-bold">{r.type}</th>
                  <td className="px-5 py-4">{r.rating}</td>
                  <td className="px-5 py-4">{r.thickness}</td>
                  <td className="px-5 py-4">{r.maxSize}</td>
                  <td className="px-5 py-4">{r.report}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>

      <Container className="flex flex-wrap gap-6 py-10">
        <div className="flex-[1_1_520px] rounded-md bg-white p-9">
          <h2 className="text-[28px] font-extrabold tracking-[-0.02em]">Every set leaves the factory with</h2>
          <ul className="mt-5 flex flex-col gap-3.5 text-[17px]">
            {(range.included ?? defaultIncluded).map((i) => (
              <li key={i} className="flex gap-3">
                <span className="font-extrabold text-flame" aria-hidden="true">✓</span>
                {i}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-[1_1_340px] rounded-md bg-char p-9 text-ash">
          <h2 className="text-[28px] font-extrabold tracking-[-0.02em]">{range.sideTitle}</h2>
          {range.sideBody.map((p) => (
            <p key={p} className="mt-3.5 leading-relaxed text-mist">{p}</p>
          ))}
          {range.sideList && (
            <ul className="mt-4 text-[17px] leading-loose">
              {range.sideList.map((s) => <li key={s}>{s}</li>)}
            </ul>
          )}
          {range.crossLinks?.map((l) => (
            <p key={l.href} className="mt-3.5">
              <Link href={l.href} className="text-ember">{l.label} →</Link>
            </p>
          ))}
        </div>
      </Container>

      <Container className="pt-10 pb-20">
        <h2 id="docs" className="scroll-mt-6 text-4xl font-extrabold tracking-[-0.02em]">Documents for specifiers</h2>
        <div className="mt-6 flex flex-wrap gap-4">
          {range.docs.map((d) => (
            <a key={d.title} href={d.href} className="flex-[1_1_240px] rounded-md border border-line bg-white p-6 text-char no-underline hover:border-char">
              <div className="text-xs font-extrabold tracking-[0.14em] text-flame">{d.kind}</div>
              <div className="mt-2 text-lg font-extrabold">{d.title}</div>
              <div className="mt-1 text-sm text-steel">{d.note}</div>
            </a>
          ))}
        </div>
        <div className="mt-8 flex items-start gap-4 rounded-md border-[1.5px] border-flame bg-white px-7 py-6">
          <div className="text-lg font-extrabold text-flame" aria-hidden="true">!</div>
          <p className="leading-relaxed">
            The fire rating holds only if the door is installed as tested, with the supplied frame, hardware and seals.
            Cutting the leaf, swapping hinges or adding unapproved glazing voids the rating. [INSTALLATION / SITE
            SUPERVISION OPTIONS]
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

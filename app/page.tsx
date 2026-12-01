import Link from "next/link";
import { ButtonLink, Container, DoorLabel, Eyebrow } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";
import VerifyForm from "@/components/VerifyForm";
import { checklist, site } from "@/lib/site";

const problems = [
  {
    t: "Untested “fire” doors",
    d: "Leaves described as fire-rated that have never been through a fire test, or were tested in a different form from the one on site.",
  },
  {
    t: "Leaf without its frame",
    d: "A fire door is tested as a whole assembly. A rated leaf hung in an untested frame with the wrong hardware isn’t the door that was tested.",
  },
  {
    t: "Paperwork that doesn’t match",
    d: "Certificates for a different product, size or core, and no label that ties the door on site back to a real test report.",
  },
];

const redThread = [
  { t: "Tested", d: "The test report for this exact door configuration." },
  { t: "Made", d: "Serial, manufacture date, size, core, frame, seals and hardware." },
  { t: "Supplied", d: "Customer, project and door number on the schedule." },
  { t: "Installed", d: "Who fitted it, when, and to which installation guide." },
  { t: "Checked", d: "Every certiCHECK and repair, with the date and name." },
  { t: "Handed over", d: "The passport passes to each new owner or manager." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="border-t border-[#2A2D33] bg-char text-ash">
        <Container className="flex flex-wrap items-center gap-14 py-20 md:py-24">
          <div className="min-w-0 flex-[999_1_520px]">
            <Eyebrow tone="ember">Certified fire doors · South Africa</Eyebrow>
            <h1 className="mt-4 text-[44px] leading-[1.02] font-extrabold tracking-[-0.03em] md:text-[64px]">
              It only counts as a fire door if it’s been tested.
            </h1>
            <p className="mt-6 max-w-[600px] text-lg leading-relaxed text-mist md:text-xl">
              certiFLAME doors are tested as complete door-and-frame sets, labelled, and traceable. Every door we
              supply links back to its own test evidence, so your building passes inspection and your insurer has
              something to check.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <ButtonLink href="/contact">Request a quote</ButtonLink>
              <ButtonLink href="/verify" variant="outline-light">
                Verify a certiFLAME door
              </ButtonLink>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_340px] rounded-md bg-ash p-7 text-char">
            <div className="text-xs font-bold tracking-[0.16em] text-steel uppercase">Every door carries this</div>
            <div className="mt-3.5">
              <DoorLabel />
            </div>
            <div className="mt-2 text-xs text-steel">Example label from a SANS 1253 Class A door.</div>
            <p className="mt-4 text-[15px] leading-normal text-ink-2">
              Enter the serial number on our website to see the rating, the test it’s covered by and the project the
              door was supplied to.
            </p>
          </div>
        </Container>
      </section>

      {/* PROBLEM */}
      <Container className="pt-24 pb-10">
        <Eyebrow>The problem</Eyebrow>
        <h2 className="mt-3.5 max-w-[820px] text-[34px] leading-tight font-extrabold tracking-[-0.02em] md:text-[44px]">
          A heavy door with a sticker on it is not a fire door.
        </h2>
        <p className="mt-5 max-w-[760px] text-lg leading-relaxed text-ink-2">
          The National Building Regulations (SANS 10400-T) require every fire door to comply with SANS 1253. In
          practice, plenty of doors are sold as “fire-rated” with nothing behind the claim, and the risk lands on
          whoever signs off the building.
        </p>
        <div className="mt-11 flex flex-wrap gap-6">
          {problems.map((p, i) => (
            <div key={p.t} className="flex-[1_1_260px] rounded-md bg-white p-7">
              <div className="text-[40px] leading-none font-extrabold text-flame">0{i + 1}</div>
              <h3 className="mt-3.5 text-xl font-extrabold">{p.t}</h3>
              <p className="mt-2.5 leading-relaxed text-ink-2">{p.d}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* RANGES */}
      <Container className="py-14">
        <Eyebrow>Two ranges, one standard of proof</Eyebrow>
        <h2 className="mt-3.5 text-[34px] leading-tight font-extrabold tracking-[-0.02em] md:text-[44px]">
          Choose the right certification for your project
        </h2>
        <div className="mt-9 flex flex-wrap gap-6">
          <div className="flex flex-[1_1_420px] flex-col gap-4 rounded-md bg-char p-10 text-ash">
            <Eyebrow tone="ember">Made in South Africa</Eyebrow>
            <h3 className="text-[32px] font-extrabold tracking-[-0.02em]">SANS 1253 tested range</h3>
            <p className="text-[17px] leading-relaxed text-mist">
              Timber fire doors made in our own joinery, tested in South Africa and supplied as complete door-and-frame
              sets for local building plans.
            </p>
            <Link href="/fire-doors/sans-1253" className="mt-2 font-bold text-ember no-underline hover:underline">
              See the SANS range →
            </Link>
          </div>
          <div className="flex flex-[1_1_420px] flex-col gap-4 rounded-md border border-line bg-white p-10">
            <Eyebrow>For BS / UK specifications</Eyebrow>
            <h3 className="text-[32px] font-extrabold tracking-[-0.02em]">FD30 range</h3>
            <p className="text-[17px] leading-relaxed text-ink-2">
              Two Kiwa-assessed lines for projects specified to BS: FD30 Classic moulded doors (BS 476-22, single and
              double) and FD30 Shaker &amp; Grooved (tested to BS EN 1634-1).
            </p>
            <Link href="/fire-doors/fd30" className="mt-2 font-bold text-flame no-underline hover:underline">
              See the FD30 range →
            </Link>
          </div>
        </div>
      </Container>

      {/* CHECKLIST */}
      <section id="check" className="mt-10 bg-white">
        <Container className="flex flex-wrap gap-14 py-20">
          <div className="min-w-0 flex-[1_1_340px]">
            <Eyebrow>Compliance guide</Eyebrow>
            <h2 className="mt-3.5 text-[34px] leading-tight font-extrabold tracking-[-0.02em] md:text-[40px]">
              Five questions to ask before you accept a fire door
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
              For architects, QSs, contractors, fire engineers and building owners. Ask these of any supplier, us
              included.
            </p>
            <div className="mt-6">
              <ButtonLink href="/fire-door-checklist" variant="dark">
                Get the full checklist (PDF)
              </ButtonLink>
            </div>
          </div>
          <ol className="min-w-0 flex-[999_1_520px]">
            {checklist.map((c, i) => (
              <li key={c.q} className={`flex gap-5 py-5 ${i === 0 ? "border-t-2 border-char" : "border-t border-line"} ${i === checklist.length - 1 ? "border-b border-line" : ""}`}>
                <div className="w-8 text-xl font-extrabold text-flame">{i + 1}</div>
                <div>
                  <div className="text-[19px] font-extrabold">{c.q}</div>
                  <div className="mt-1.5 leading-relaxed text-ink-2">{c.a}</div>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* certiTRACE */}
      <Container className="py-20">
        <div className="flex flex-wrap gap-14">
          <div className="min-w-0 flex-[1_1_380px]">
            <Eyebrow>
              <span className="text-[15px] tracking-[0.04em] normal-case">certiTRACE</span>
            </Eyebrow>
            <h2 className="mt-3.5 text-[34px] leading-tight font-extrabold tracking-[-0.02em] md:text-[40px]">
              Every certiFLAME door comes with a passport
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
              After the Grenfell Tower fire, the UK made a “golden thread” of safety information law for higher-risk
              buildings. South Africa has nothing like it yet, so when a fire door is questioned, nobody can prove what
              it is or when it was last checked.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
              certiTRACE is our answer. Like a passport, it proves who a door is, where it came from and everywhere
              it’s been: one unbroken record from the test house to the factory, the site and every check after.
            </p>
            <div className="mt-6">
              <ButtonLink href="/fire-door-checklist" variant="dark">
                Get the free fire door register
              </ButtonLink>
            </div>
          </div>
          <ol className="grid min-w-0 flex-[999_1_520px] grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            {redThread.map((r, i) => (
              <li key={r.t} className="border-l-[3px] border-flame py-1 pl-4">
                <div className="font-extrabold">
                  {i + 1} · {r.t}
                </div>
                <div className="mt-1 leading-relaxed text-ink-2">{r.d}</div>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      {/* VERIFY */}
      <section className="bg-char text-ash">
        <Container className="flex flex-wrap items-center gap-10 py-20">
          <div className="min-w-0 flex-[1_1_420px]">
            <h2 className="text-[34px] leading-tight font-extrabold tracking-[-0.02em] md:text-[40px]">
              Check a door’s certiTRACE passport
            </h2>
            <p className="mt-3.5 text-[17px] leading-relaxed text-mist">
              Type in the serial number from the door-edge label. You’ll see the rating, the standard, the test it’s covered by
              and where the door was supplied.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_420px]">
            <VerifyForm dark redirect />
          </div>
        </Container>
      </section>

      {/* QUOTE */}
      <Container className="flex flex-wrap gap-14 py-20">
        <div className="min-w-0 flex-[1_1_340px]">
          <Eyebrow>Specifiers &amp; contractors</Eyebrow>
          <h2 className="mt-3.5 text-[34px] leading-tight font-extrabold tracking-[-0.02em] md:text-[40px]">
            Send us your door schedule
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
            We’ll price each fire door against the right tested specification and send the certiFLAME data sheet with
            the quote. The full test report is available to your team under an NDA.
          </p>
          <div className="mt-6 leading-8">
            {site.phone}
            <br />
            {site.email}
            <br />
            Cape Town · KwaZulu-Natal
          </div>
        </div>
        <div className="min-w-0 flex-[999_1_520px]">
          <EnquiryForm compact />
        </div>
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import GuideForm from "@/components/GuideForm";
import { Container, Eyebrow } from "@/components/ui";
import { checklist } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Fire Door Compliance Checklist (South Africa)",
  description:
    "Five questions to ask before you accept a fire door: what SANS 10400-T and SANS 1253 require, red flags, and how to check the evidence. Free PDF.",
};

export default function ChecklistPage() {
  return (
    <section className="border-t border-[#2A2D33] bg-char text-ash">
      <Container className="flex flex-wrap gap-14 py-20">
        <div className="min-w-0 flex-[1_1_420px]">
          <Eyebrow tone="ember">Free guide · 4 pages</Eyebrow>
          <h1 className="mt-3.5 text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[52px]">
            The fire door checklist
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-mist">
            Five questions to ask before you accept a fire door in South Africa. For architects, QSs, contractors, fire
            engineers and building owners.
          </p>
          <ol className="mt-8 flex flex-col gap-3">
            {checklist.map((c, i) => (
              <li key={c.q} className="flex gap-3.5 text-[17px]">
                <span className="w-6 font-extrabold text-ember">{i + 1}</span>
                {c.q}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-mist">Plus what the regulations require, where fire doors come up, and the red flags.</p>
        </div>
        <div className="min-w-0 flex-[1_1_440px]">
          <GuideForm />
        </div>
      </Container>
    </section>
  );
}

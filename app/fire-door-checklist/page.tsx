import type { Metadata } from "next";
import GuideForm from "@/components/GuideForm";
import { Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free Fire Door Compliance Checklist (South Africa)",
  description:
    "Buy it right, keep it right: five questions to ask any fire door supplier, certiCHECK (the 5-minute fire door check), the certiTRACE passport for every door, and a free fire door register. Free PDF.",
};

const inside = [
  "Five questions to ask any supplier before you accept a fire door",
  "What SANS 10400-T and SANS 1253 require, and where fire doors come up",
  "certiCHECK: the 5-minute fire door check, and how often to do it",
  "certiTRACE: a passport for every fire door, with a ready-to-use fire door register",
  "Red flags: when to walk away",
];

export default function ChecklistPage() {
  return (
    <section className="border-t border-[#2A2D33] bg-char text-ash">
      <Container className="flex flex-wrap gap-14 py-20">
        <div className="min-w-0 flex-[1_1_420px]">
          <Eyebrow tone="ember">Free guide · 6 pages</Eyebrow>
          <h1 className="mt-3.5 text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[52px]">
            The fire door checklist
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-mist">
            Buy it right. Keep it right. For architects, QSs, contractors, fire engineers, facilities managers and
            building owners in South Africa.
          </p>
          <ul className="mt-8 flex flex-col gap-3">
            {inside.map((t) => (
              <li key={t} className="flex gap-3.5 text-[17px]">
                <span className="font-extrabold text-ember" aria-hidden="true">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_440px]">
          <GuideForm />
        </div>
      </Container>
    </section>
  );
}

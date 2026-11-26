import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import ContactForm from "@/components/ContactForm";
import { Container, Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & Contact",
  description:
    "certiFLAME is the certified fire door range of Panel & Pane Joinery, Cape Town and KwaZulu-Natal. Request a quote or ask a compliance question.",
};

const proofs = [
  { t: "Tested", d: "as complete door-and-frame sets" },
  { t: "Labelled", d: "with a unique serial on every leaf" },
  { t: "Traceable", d: "back to the test report, online" },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-t border-[#2A2D33] bg-char text-ash">
        <Container className="flex flex-wrap items-center gap-14 py-20">
          <div className="min-w-0 flex-[999_1_520px]">
            <Eyebrow tone="ember">About certiFLAME</Eyebrow>
            <h1 className="mt-3.5 text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[52px]">
              Made by joiners who got tired of guessing
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              certiFLAME is the fire door range of Panel &amp; Pane Joinery, a timber door and joinery manufacturer
              working from Cape Town and KwaZulu-Natal. {site.yearsTrading} years of building doors for local projects
              and export clients showed us how often “fire-rated” on site meant nothing on paper. So we built a range
              where every door can prove what it is.
            </p>
          </div>
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4.5 rounded-md border border-[#3A3E45] p-7">
            {proofs.map((p) => (
              <div key={p.t}>
                <div className="text-[34px] font-extrabold text-ember">{p.t}</div>
                <div className="text-[15px] text-mist">{p.d}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="flex flex-wrap gap-14 py-20">
        <div className="min-w-0 flex-[1_1_340px]">
          <h2 className="text-[40px] leading-tight font-extrabold tracking-[-0.02em]">Talk to us</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
            Quotes, technical questions, or a door you want us to look at. We usually reply within {site.replyTime}.
          </p>
          <dl className="mt-7 flex flex-col gap-4.5">
            <div><dt className="text-[13px] text-steel">Phone</dt><dd className="font-bold">{site.phone}</dd></div>
            <div><dt className="text-[13px] text-steel">Email</dt><dd className="font-bold">{site.email}</dd></div>
            {site.addresses.map((a) => (
              <div key={a.label}><dt className="text-[13px] text-steel">{a.label}</dt><dd className="font-bold">{a.value}</dd></div>
            ))}
            <div><dt className="text-[13px] text-steel">We supply</dt><dd className="font-bold">{site.regions}</dd></div>
          </dl>
        </div>
        <div className="min-w-0 flex-[999_1_520px]">
          <Suspense fallback={<EnquiryForm />}>
            <ContactForm />
          </Suspense>
        </div>
      </Container>
    </>
  );
}

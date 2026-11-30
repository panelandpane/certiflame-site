import type { Metadata } from "next";
import { Suspense } from "react";
import VerifyForm from "@/components/VerifyForm";
import VerifyFromUrl from "@/components/VerifyFromUrl";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Verify a Fire Door",
  description:
    "Check a certiFLAME fire door's serial number: see its fire rating, the test it's covered by, manufacture date and the project it was supplied to.",
};

export default function VerifyPage() {
  return (
    <Container className="max-w-[1000px] pt-18 pb-24">
      <h1 className="text-[40px] font-extrabold tracking-[-0.03em] md:text-5xl">Check a door’s certiTRACE passport</h1>
      <p className="mt-3.5 max-w-[680px] text-lg leading-relaxed text-ink-2">
        The serial number is on the label on the hinge edge of the door leaf. Inspectors, insurers and building owners
        can check any door here, free.
      </p>
      <div className="mt-7">
        <Suspense fallback={<VerifyForm />}>
          <VerifyFromUrl />
        </Suspense>
      </div>
    </Container>
  );
}

"use client";

import { useSearchParams } from "next/navigation";
import EnquiryForm from "./EnquiryForm";

/** Enquiry form that pre-fills "Reporting a door" when sent here from a failed verification. */
export default function ContactForm() {
  const params = useSearchParams();
  const topic = params.get("topic");
  const serial = params.get("serial");
  const reporting = topic === "report";
  const requesting = topic === "test-report";
  let defaultMessage = "";
  if (reporting && serial) defaultMessage = `I checked serial ${serial} on your website and it didn't match. The door is at: `;
  if (requesting)
    defaultMessage = `Please send me the full test report${serial ? ` for door ${serial}` : ""}. I'm happy to sign an NDA. Project / reason: `;
  return (
    <EnquiryForm
      key={`${topic}-${serial}`}
      defaultTopic={reporting ? "Reporting a door" : requesting ? "Requesting a test report (under NDA)" : undefined}
      defaultMessage={defaultMessage}
    />
  );
}

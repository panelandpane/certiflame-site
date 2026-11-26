"use client";

import { useSearchParams } from "next/navigation";
import EnquiryForm from "./EnquiryForm";

/** Enquiry form that pre-fills "Reporting a door" when sent here from a failed verification. */
export default function ContactForm() {
  const params = useSearchParams();
  const reporting = params.get("topic") === "report";
  const serial = params.get("serial");
  return (
    <EnquiryForm
      key={`${reporting}-${serial}`}
      defaultTopic={reporting ? "Reporting a door" : undefined}
      defaultMessage={reporting && serial ? `I checked serial ${serial} on your website and it didn't match. The door is at: ` : ""}
    />
  );
}

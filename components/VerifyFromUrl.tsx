"use client";

import { useSearchParams } from "next/navigation";
import VerifyForm from "./VerifyForm";

export default function VerifyFromUrl() {
  const serial = useSearchParams().get("serial") || "";
  return <VerifyForm key={serial} initialSerial={serial} />;
}

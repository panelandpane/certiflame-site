"use client";

import { useState } from "react";
import { inputClass, labelClass } from "./ui";
import { trackConversion } from "@/lib/gtag";

type Status = "idle" | "sending" | "sent" | "error";

export default function EnquiryForm({
  compact = false,
  defaultTopic = "A quote for fire doors",
  defaultMessage = "",
}: {
  compact?: boolean;
  defaultTopic?: string;
  defaultMessage?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const data = new FormData(e.currentTarget);
    const file = data.get("file");
    if (file instanceof File && file.size > 4 * 1024 * 1024) {
      setStatus("error");
      setError("That file is over 4 MB. Please email it to us instead, or send a smaller file.");
      return;
    }
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      trackConversion("quote");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-md bg-white p-8" role="status">
        <div className="text-2xl font-extrabold">Thank you, we’ve got it.</div>
        <p className="mt-2 text-ink-2">We’ll come back to you shortly with pricing and the matching certiFLAME data sheet.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-wrap gap-4 rounded-md bg-white p-8">
      {!compact && (
        <label className={`${labelClass} basis-full`}>
          I’m enquiring about
          <select name="topic" className={inputClass} defaultValue={defaultTopic}>
            <option>A quote for fire doors</option>
            <option>Technical / compliance question</option>
            <option>Requesting a test report (under NDA)</option>
            <option>Reporting a door</option>
            <option>Something else</option>
          </select>
        </label>
      )}
      <label className={`${labelClass} flex-[1_1_220px]`}>
        Name
        <input name="name" required autoComplete="name" className={inputClass} />
      </label>
      <label className={`${labelClass} flex-[1_1_220px]`}>
        Company
        <input name="company" autoComplete="organization" className={inputClass} />
      </label>
      <label className={`${labelClass} flex-[1_1_220px]`}>
        Email
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </label>
      <label className={`${labelClass} flex-[1_1_220px]`}>
        Phone
        <input name="phone" type="tel" autoComplete="tel" className={inputClass} />
      </label>
      {!compact && (
        <>
          <label className={`${labelClass} flex-[1_1_220px]`}>
            I am a…
            <select name="role" className={inputClass} defaultValue="Architect / designer">
              <option>Architect / designer</option>
              <option>Quantity surveyor</option>
              <option>Contractor</option>
              <option>Fire engineer</option>
              <option>Building owner / developer</option>
              <option>Other</option>
            </select>
          </label>
          <label className={`${labelClass} flex-[1_1_220px]`}>
            Project location
            <input name="location" className={inputClass} />
          </label>
        </>
      )}
      <label className={`${labelClass} basis-full`}>
        {compact ? "Project and door details" : "Message"}
        <textarea name="message" rows={compact ? 4 : 5} required defaultValue={defaultMessage} className={inputClass} />
      </label>
      <label className={`${labelClass} basis-full`}>
        Door schedule or drawings (optional, max 4 MB)
        <input name="file" type="file" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.jpg,.png" className="font-normal" />
      </label>
      {/* honeypot: real people never see or fill this */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex basis-full flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded bg-flame px-6 py-4 font-bold text-white hover:bg-flame-dark disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : compact ? "Request a quote" : "Send"}
        </button>
        {status === "error" && (
          <p role="alert" className="font-bold text-flame-dark">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}

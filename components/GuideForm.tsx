"use client";

import { useState } from "react";
import { inputClass, labelClass } from "./ui";
import { trackConversion } from "@/lib/gtag";
import { site } from "@/lib/site";

export default function GuideForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/guide", { method: "POST", body: new FormData(e.currentTarget) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("done");
      trackConversion("guide");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-md bg-white p-8 text-char" role="status">
        <div className="text-2xl font-extrabold">Your checklist is ready</div>
        <p className="mt-2 text-ink-2">We’ve also emailed you the link.</p>
        <a
          href={site.checklistPdf}
          download
          className="mt-5 inline-block rounded bg-flame px-6 py-4 font-bold text-white no-underline hover:bg-flame-dark"
        >
          Download the PDF
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-wrap gap-4 rounded-md bg-white p-8 text-char">
      <label className={`${labelClass} flex-[1_1_220px]`}>
        Name
        <input name="name" required autoComplete="name" className={inputClass} />
      </label>
      <label className={`${labelClass} flex-[1_1_220px]`}>
        Work email
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </label>
      <label className={`${labelClass} flex-[1_1_220px]`}>
        Company
        <input name="company" autoComplete="organization" className={inputClass} />
      </label>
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
      <label className="flex basis-full items-start gap-2.5 text-sm">
        <input name="optin" type="checkbox" className="mt-1 h-4 w-4" />
        Send me occasional fire door compliance updates (you can unsubscribe at any time).
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex basis-full flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded bg-flame px-6 py-4 font-bold text-white hover:bg-flame-dark disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Get the checklist"}
        </button>
        {status === "error" && <p role="alert" className="font-bold text-flame-dark">{error}</p>}
      </div>
      <p className="basis-full text-xs text-steel">
        We use your details only to send the checklist and, if you tick the box, compliance updates. We don’t share them.
      </p>
    </form>
  );
}

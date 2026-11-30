"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export type DoorRecord = {
  serial: string;
  range: string;
  rating: string;
  door_type: string;
  test_report: string;
  test_house: string | null;
  manufactured_on: string | null;
  project: string | null;
  door_ref: string | null;
};

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "found"; door: DoorRecord }
  | { kind: "missing"; serial: string }
  | { kind: "error"; message: string };

export function normaliseSerial(raw: string) {
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

async function fetchDoor(s: string): Promise<State> {
  try {
    const res = await fetch(`/api/verify?serial=${encodeURIComponent(s)}`);
    const json = await res.json().catch(() => ({}));
    if (res.status === 404) return { kind: "missing", serial: s };
    if (!res.ok) return { kind: "error", message: json.error || "Verification is unavailable right now." };
    return { kind: "found", door: json.door };
  } catch {
    return { kind: "error", message: "Verification is unavailable right now." };
  }
}

export default function VerifyForm({
  dark = false,
  redirect = false,
  initialSerial = "",
}: {
  dark?: boolean;
  redirect?: boolean;
  initialSerial?: string;
}) {
  const router = useRouter();
  const [serial, setSerial] = useState(initialSerial);

  const [state, setState] = useState<State>(() =>
    normaliseSerial(initialSerial) ? { kind: "loading" } : { kind: "idle" },
  );

  async function lookup(raw: string) {
    const s = normaliseSerial(raw);
    if (!s) return;
    setState({ kind: "loading" });
    setState(await fetchDoor(s));
  }

  useEffect(() => {
    const s = normaliseSerial(initialSerial);
    if (!s) return;
    let live = true;
    fetchDoor(s).then((result) => {
      if (live) setState(result);
    });
    return () => {
      live = false;
    };
  }, [initialSerial]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (redirect) {
      router.push(`/verify?serial=${encodeURIComponent(normaliseSerial(serial))}`);
      return;
    }
    const s = normaliseSerial(serial);
    // The page re-mounts this form (keyed on ?serial=) and looks the new serial up.
    if (s === normaliseSerial(initialSerial)) void lookup(s);
    else router.replace(`/verify?serial=${encodeURIComponent(s)}`, { scroll: false });
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="flex flex-wrap items-end gap-3">
        <label className="flex flex-[1_1_260px] flex-col gap-2 text-sm font-bold">
          Door serial number
          <input
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            placeholder="e.g. CF-000123"
            required
            autoCapitalize="characters"
            className={`rounded border-[1.5px] px-4 py-3.5 text-lg font-normal ${
              dark ? "border-steel bg-char-2 text-ash placeholder:text-steel" : "border-char bg-white text-char"
            }`}
          />
        </label>
        <button
          type="submit"
          disabled={state.kind === "loading"}
          className="rounded bg-flame px-7 py-4 font-bold text-white hover:bg-flame-dark disabled:opacity-60"
        >
          {state.kind === "loading" ? "Checking…" : "Verify"}
        </button>
      </form>

      <div aria-live="polite">
        {state.kind === "found" && <Found door={state.door} />}
        {state.kind === "missing" && <Missing serial={state.serial} />}
        {state.kind === "error" && (
          <p role="alert" className="mt-6 font-bold text-flame-dark">
            {state.message}
          </p>
        )}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-[13px] text-steel">{label}</div>
      <div className="mt-1 font-bold">{value || "—"}</div>
    </div>
  );
}

function Found({ door }: { door: DoorRecord }) {
  const made = door.manufactured_on
    ? new Date(door.manufactured_on).toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })
    : null;
  return (
    <div className="mt-8 overflow-hidden rounded-md border border-line bg-white text-char">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-char px-7 py-6 text-ash">
        <div className="flex items-center gap-3.5">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#3FB37F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <polyline points="7.5 12.5 10.5 15.5 16.5 9" />
          </svg>
          <div>
            <div className="text-[22px] font-extrabold">Genuine certiFLAME door</div>
            <div className="text-[15px] text-mist">Serial {door.serial}</div>
          </div>
        </div>
        <Link
          href={`/contact?topic=test-report&serial=${encodeURIComponent(door.serial)}`}
          className="font-bold text-ember no-underline hover:underline"
        >
          Request the full test report (NDA)
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-x-10 gap-y-5 p-7 sm:grid-cols-2">
        <Field label="Range" value={door.range} />
        <Field label="Fire rating" value={door.rating} />
        <Field label="Door type" value={door.door_type} />
        <Field label="Test report" value={[door.test_report, door.test_house].filter(Boolean).join(" · ")} />
        <Field label="Manufactured" value={made ? `${made} · Panel & Pane Joinery` : null} />
        <Field label="Supplied to" value={[door.project, door.door_ref && `door ${door.door_ref}`].filter(Boolean).join(" · ")} />
      </div>
      <div className="bg-ash px-7 py-5 text-[15px] leading-relaxed text-ink-2">
        This confirms the door was made and supplied as tested. It can’t confirm how it was installed or maintained.
        Check the frame, gaps, seals and closer on site.
      </div>
    </div>
  );
}

function Missing({ serial }: { serial: string }) {
  return (
    <div className="mt-8 flex items-start gap-4 rounded-md border-2 border-flame bg-white p-7 text-char">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#D9381E" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true" className="shrink-0">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="7" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12" y2="17" />
      </svg>
      <div>
        <div className="text-[22px] font-extrabold">We can’t find serial {serial}</div>
        <p className="mt-2 leading-relaxed text-ink-2">
          Check the number and try again. If it still doesn’t match, this door is not a certiFLAME door, even if it
          carries our name. Please report it to us so we can follow up.
        </p>
        <Link
          href={`/contact?topic=report&serial=${encodeURIComponent(serial)}`}
          className="mt-4 inline-block rounded bg-char px-5 py-3 font-bold text-ash no-underline"
        >
          Report this door
        </Link>
      </div>
    </div>
  );
}

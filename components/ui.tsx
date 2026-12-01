import Link from "next/link";
import { Symbol } from "./Logo";

export function Eyebrow({ children, tone = "flame" }: { children: React.ReactNode; tone?: "flame" | "ember" }) {
  return (
    <div className={`text-[13px] font-bold uppercase tracking-[0.18em] ${tone === "ember" ? "text-ember" : "text-flame"}`}>
      {children}
    </div>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1200px] px-6 ${className}`}>{children}</div>;
}

export function ButtonLink({
  href,
  children,
  variant = "flame",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "flame" | "outline-light" | "dark";
}) {
  const styles = {
    flame: "bg-flame text-white hover:bg-flame-dark",
    "outline-light": "border-[1.5px] border-ash text-ash hover:bg-ash hover:text-char",
    dark: "bg-char text-ash hover:bg-black",
  }[variant];
  return (
    <Link href={href} className={`inline-block rounded px-6 py-4 font-bold no-underline ${styles}`}>
      {children}
    </Link>
  );
}

/** The door-edge certification label, as printed on every leaf. */
export function DoorLabel() {
  return (
    <div className="flex rounded border-2 border-char bg-ash text-char">
      <div className="flex items-center bg-char p-3.5">
        <Symbol size={40} simple />
      </div>
      <div className="px-3.5 py-2.5 text-sm leading-7">
        <div>
          <span className="text-steel">Standard</span> <b>SANS 1253</b>
        </div>
        <div>
          <span className="text-steel">Rating</span> <b>Class A, 60 min</b>
        </div>
        <div>
          <span className="text-steel">Tested by</span> <b>Ignis, Jan 2026</b>
        </div>
        <div>
          <span className="text-steel">Serial</span> <b className="tracking-[0.06em]">CF-000001</b>
        </div>
        <div className="text-xs leading-6 text-steel">Verify at certiflame.co.za/verify</div>
      </div>
    </div>
  );
}

export const inputClass =
  "w-full rounded border-[1.5px] border-[#CEC7BF] bg-white px-3.5 py-3 font-normal text-char focus:border-char";
export const labelClass = "flex flex-col gap-1.5 text-sm font-bold";

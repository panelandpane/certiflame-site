"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Symbol, Wordmark } from "./Logo";

const links = [
  { href: "/fire-doors/sans-1253", label: "SANS-tested doors" },
  { href: "/fire-doors/en-tested", label: "EN-tested doors" },
  { href: "/fire-door-checklist", label: "Compliance guide" },
  { href: "/verify", label: "Verify a door" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-char text-ash">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5 no-underline" aria-label="certiFLAME home">
          <Symbol size={40} simple />
          <Wordmark className="text-[26px]" />
        </Link>
        <button
          type="button"
          className="rounded border border-steel px-3 py-2 text-sm font-bold md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
        <nav
          id="site-nav"
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pb-2 text-[15px] font-medium md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:pb-0`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`no-underline hover:text-ember ${path.startsWith(l.href) ? "text-ember" : "text-ash"}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded bg-flame px-5 py-3 font-bold text-white no-underline hover:bg-flame-dark"
            onClick={() => setOpen(false)}
          >
            Request a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}

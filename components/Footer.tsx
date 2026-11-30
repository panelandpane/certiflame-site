import Link from "next/link";
import { Endorsement, Wordmark } from "./Logo";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto bg-char text-mist">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start justify-between gap-8 px-6 py-12">
        <div>
          <Wordmark className="text-2xl text-ash" />
          <div className="mt-2">
            <Endorsement className="text-camel" />
          </div>
        </div>
        <div className="flex flex-wrap gap-10 text-sm leading-7">
          <div className="flex flex-col">
            <Link href="/fire-doors/sans-1253" className="text-mist no-underline hover:text-ash">SANS-tested doors</Link>
            <Link href="/fire-doors/en-tested" className="text-mist no-underline hover:text-ash">EN-tested doors</Link>
            <Link href="/fire-door-checklist" className="text-mist no-underline hover:text-ash">Fire door checklist</Link>
          </div>
          <div className="flex flex-col">
            <Link href="/verify" className="text-mist no-underline hover:text-ash">Verify a door</Link>
            <Link href="/contact" className="text-mist no-underline hover:text-ash">About &amp; contact</Link>
            <span>{site.phone}</span>
          </div>
        </div>
        <p className="w-full border-t border-[#2A2D33] pt-6 text-sm">
          Fire ratings apply only to doors supplied and installed as tested. Data sheets come with every quote; full
          test reports are available on request under a non-disclosure agreement. © Panel &amp; Pane Joinery.
        </p>
      </div>
    </footer>
  );
}

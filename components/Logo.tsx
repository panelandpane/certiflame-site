const FLAME_D =
  "M50 6 C58 24 78 36 78 60 C78 80 66 94 50 94 C34 94 22 80 22 62 C22 48 30 40 36 32 C36 44 42 50 48 52 C44 38 46 20 50 6 Z";

/** The certiFLAME symbol: a door frame holding a flame. */
export function Symbol({
  size = 40,
  line = "#F4F1EC",
  simple = false,
  label,
}: {
  size?: number;
  line?: string;
  simple?: boolean;
  label?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <rect x="24" y="6" width="52" height="86" fill="none" stroke={line} strokeWidth={simple ? 7 : 6} />
      <path transform="translate(22 18) scale(0.5)" d={FLAME_D} fill="#D9381E" />
      {!simple && (
        <>
          <line x1="67" y1="52" x2="67" y2="64" stroke={line} strokeWidth="4" strokeLinecap="round" />
          <line x1="12" y1="95" x2="88" y2="95" stroke={line} strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`tracking-[-0.02em] ${className}`}>
      <span className="font-normal">certi</span>
      <span className="font-extrabold">FLAME</span>
    </span>
  );
}

export function Endorsement({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-cinzel text-xs uppercase tracking-[0.2em] ${className}`}>
      by Panel &amp; Pane Joinery
      {/* Panel & Pane emblem, drawn in the text colour via a CSS mask */}
      <span
        role="img"
        aria-label="Panel & Pane Joinery logo"
        className="inline-block size-[22px] shrink-0 bg-current [mask:url(/pp-emblem.png)_center/contain_no-repeat]"
      />
    </span>
  );
}

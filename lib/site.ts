/**
 * certiFLAME — ALL editable site content lives here.
 * Anything in [SQUARE BRACKETS] is a placeholder: replace it with the real
 * value from your test reports / company details before going live.
 */

export const site = {
  name: "certiFLAME",
  url: "https://www.certiflame.co.za", // [CONFIRM DOMAIN]
  phone: "[PHONE]",
  email: "[EMAIL]",
  addresses: [
    { label: "Cape Town factory", value: "[ADDRESS]" },
    { label: "KwaZulu-Natal", value: "[ADDRESS]" },
  ],
  regions: "[NATIONWIDE / REGIONS]",
  replyTime: "[ONE WORKING DAY]",
  yearsTrading: "[YEARS]",
  checklistPdf: "/certiflame-fire-door-checklist.pdf",
};

export type RangeRow = {
  type: string;
  rating: string;
  thickness: string;
  maxSize: string;
  report: string;
};

export type Range = {
  slug: "sans-1253" | "fd30-classic" | "fd30-shaker-grooved";
  navLabel: string;
  eyebrow: string;
  title: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  ratingHeader: string;
  reportHeader: string;
  rows: RangeRow[];
  listNote?: string;
  included?: string[];
  sideTitle: string;
  sideBody: string[];
  sideList?: string[];
  crossLinks?: { label: string; href: string }[];
  docs: { kind: string; title: string; note: string; href: string }[];
};

export const ranges: Range[] = [
  {
    slug: "sans-1253",
    navLabel: "SANS-tested doors",
    eyebrow: "Made in South Africa",
    title: "SANS 1253 tested fire doors, built in our own joinery",
    intro:
      "Timber fire doors tested in South Africa and supplied as complete, labelled door-and-frame sets. They’re the deemed-to-satisfy route for SANS 10400-T, so no special approval is needed on a local building plan.",
    metaTitle: "SANS 1253 Tested Fire Doors | Made in South Africa",
    metaDescription:
      "Timber fire doors tested to SANS 1253, supplied as complete labelled door-and-frame sets with a unique serial and a certiFLAME data sheet. Made by Panel & Pane Joinery.",
    ratingHeader: "SANS 1253 class",
    reportHeader: "Test report",
    rows: [
      // Ignis Testing report 2026-01-29 PANELPANE (SANS 10177-2 / SANS 1253), valid to 29 Jan 2031.
      // Only add a row when a test report covers that exact configuration.
      {
        type: "Single leaf, solid (no vision panel), meranti frame",
        rating: "Class A: 60 min stability (also meets Class E and F)",
        thickness: "42 mm",
        maxSize: "[CONFIRM SIZE RANGE WITH IGNIS]",
        report: "Ignis Testing, 2026-01-29 PANELPANE (valid to Jan 2031)",
      },
    ],
    sideTitle: "Finishes",
    sideBody: ["Only finishes covered by the test evidence are offered."],
    sideList: ["[VENEER SPECIES]", "[PAINT-READY / PRIMED]", "[HPL LAMINATE]"],
    docs: [
      { kind: "PDF", title: "Data sheet", note: "Rating, sizes, hardware, finishes", href: "#" },
      { kind: "NDA", title: "Full test report", note: "On request, under a non-disclosure agreement", href: "/contact?topic=test-report" },
      { kind: "PDF", title: "Installation guide", note: "Fixing, gaps, sealing", href: "#" },
      { kind: "DWG", title: "CAD details", note: "Frame and head sections", href: "#" },
    ],
  },
  {
    slug: "fd30-classic",
    navLabel: "FD30 Classic",
    eyebrow: "certiFLAME FD30 Classic · BS 476-22",
    title: "FD30 Classic: moulded fire doors, single and double",
    intro:
      "Moulded panel timber fire doors rated FD30 (30 minutes integrity) to BS 476-22, as single or double doors. Covered by a Kiwa field of application prepared for Panel & Pane Joinery, for projects specified to BS 476-22 / FD30.",
    metaTitle: "FD30 Fire Doors to BS 476-22 | Moulded Single & Double",
    metaDescription:
      "Moulded timber fire doors rated FD30 to BS 476-22: 11 panel designs plus Ripple, single and double doors, covered by Kiwa field of application PAR/25001/01. Made in South Africa.",
    ratingHeader: "Rating (BS 476-22)",
    reportHeader: "Evidence",
    listNote:
      "Twelve moulded designs: 2 and 4 panel (arched or straight), 3, 4 and 6 panel, 5PV, Ladder, Flat Board, Flat Textured Board and Ripple. We only sell what’s on this list.",
    rows: [
      // Kiwa PAR/25001/01 (BS 476-22, FD30), issued Jun 2024, valid to Jun 2029. Applus tests used with Doortec's written permission.
      {
        type: "Single door: moulded leaf, timber or MDF frame",
        rating: "FD30, either face",
        thickness: "44 mm",
        maxSize: "2040 × 941 or 2073 × 926 mm (h × w)",
        report: "Kiwa PAR/25001/01 (valid to Jun 2029)",
      },
      {
        type: "Double door: moulded leaves, MDF frame (equal or unequal pair)",
        rating: "FD30, either face",
        thickness: "44 mm",
        maxSize: "1981 × 838 mm per leaf (h × w)",
        report: "Kiwa PAR/25001/01 (valid to Jun 2029)",
      },
    ],
    included: [
      "Moulded fire door leaf, built to the assessed specification",
      "Matching timber or MDF frame with graphite intumescent seals, pre-hung",
      "Hinges, lock and closer from the report’s approved hardware list only",
      "Permanent door-edge label with a unique serial",
      "certiFLAME data sheet, design catalogue and installation instructions",
    ],
    sideTitle: "Where FD30 Classic fits",
    sideBody: [
      "This range is rated for integrity, not insulation, so it is not a substitute for SANS 1253 Class E. Use it where a project is specified to BS 476-22 / FD30, with acceptance by the project’s fire engineer.",
      "The Kiwa report has to go to Building Control and into the fire safety file, so we supply it in full with every project. In England, BS 476-22 evidence for fire doors is accepted until September 2029.",
    ],
    crossLinks: [
      { label: "Need grooved or Shaker doors? See FD30 Shaker & Grooved", href: "/fire-doors/fd30-shaker-grooved" },
      { label: "Need the SANS route? See our SANS range", href: "/fire-doors/sans-1253" },
    ],
    docs: [
      { kind: "PDF", title: "Data sheet + design catalogue", note: "FD30 rating, sizes, hardware, 12 moulded designs", href: "#" },
      { kind: "PROJECT", title: "Kiwa field of application", note: "Supplied in full with each project, for Building Control", href: "/contact?topic=test-report" },
      { kind: "PDF", title: "Installation guide", note: "Fixing, gaps, sealing", href: "#" },
      { kind: "DWG", title: "CAD details", note: "Frame and head sections", href: "#" },
    ],
  },
  {
    slug: "fd30-shaker-grooved",
    navLabel: "FD30 Shaker & Grooved",
    eyebrow: "certiFLAME FD30 Shaker & Grooved · BS EN 1634-1",
    title: "FD30 Shaker & Grooved: tested to BS EN 1634-1",
    intro:
      "Shaker Panel and Flush Grooved timber fire doorsets rated E30 (30 minutes integrity) to BS EN 1634-1, with fire from either side: the FD30 equivalent under the UK’s Approved Document B. Tested at Cambridge Fire Research in the UK and covered by a Kiwa field of application.",
    metaTitle: "FD30 / E30 Fire Doors to BS EN 1634-1 | Shaker & Grooved",
    metaDescription:
      "Timber fire doorsets rated E30 (FD30 equivalent) to BS EN 1634-1, either face exposed. Shaker Panel and Flush Grooved designs, UK-tested and covered by a Kiwa field of application. Made in South Africa.",
    ratingHeader: "Rating (BS EN 1634-1)",
    reportHeader: "Evidence",
    listNote: "Every design below is covered by our test and field-of-application evidence. We only sell what’s on this list.",
    rows: [
      // CFR2506271 (Cambridge Fire Research) + Kiwa PAR/25942/01, valid to 14 Apr 2031.
      {
        type: "Shaker Panel: panelled, mock rails, raised & fielded, mouldings",
        rating: "E30 (FD30), either face",
        thickness: "44 mm",
        maxSize: "2141 h × 925 w mm",
        report: "CFR2506271 · Kiwa PAR/25942/01 (valid to Apr 2031)",
      },
      {
        type: "Flush Grooved: plain or 16 groove patterns",
        rating: "E30 (FD30), either face",
        thickness: "44 mm",
        maxSize: "2346 × 965 or 2128 × 1063 mm (h × w)",
        report: "CFR2506271 · Kiwa PAR/25942/01 (valid to Apr 2031)",
      },
    ],
    included: [
      "Fire door leaf, built to the assessed specification",
      "Matching timber frame with Dixon intumescent seals, pre-hung",
      "Hinges, lock and overhead closer within the approved hardware rules",
      "Permanent door-edge label with a unique serial",
      "certiFLAME data sheet, design catalogue and installation instructions",
    ],
    sideTitle: "Where FD30 Shaker & Grooved fits",
    sideBody: [
      "This range is rated for integrity (E30), not insulation. SANS 1253 Class E also requires 30 minutes’ insulation, so these doors are not a like-for-like substitute for Class E.",
      "Use them where a project is specified to EN or BS, with acceptance by the project’s fire engineer. EN 1634-1 evidence stays accepted in England after BS 476-22 is withdrawn for fire doors in September 2029. We give your fire engineer the full test and assessment reports under a non-disclosure agreement.",
    ],
    crossLinks: [
      { label: "Need moulded or double doors? See FD30 Classic", href: "/fire-doors/fd30-classic" },
      { label: "Need the SANS route? See our SANS range", href: "/fire-doors/sans-1253" },
    ],
    docs: [
      { kind: "PDF", title: "Data sheet + design catalogue", note: "Rating, sizes, hardware, 16 groove designs", href: "#" },
      { kind: "NDA", title: "Test + assessment reports", note: "On request, under a non-disclosure agreement", href: "/contact?topic=test-report" },
      { kind: "PDF", title: "Installation guide", note: "Fixing, gaps, sealing", href: "#" },
      { kind: "DWG", title: "CAD details", note: "Frame and head sections", href: "#" },
    ],
  },
];

export const checklist = [
  {
    q: "Was it tested as a complete assembly?",
    a: "Door leaf, frame and hardware together, to SANS 1253 (or BS 476-22 / BS EN 1634-1 where those are specified).",
  },
  { q: "Does it arrive as a door-and-frame set?", a: "Not a leaf on its own to be hung in whatever frame is on site." },
  { q: "Is there a permanent label?", a: "Showing the rating and identifying the door. No label is a red flag." },
  { q: "Is there a self-closing device?", a: "A fire door that stays open doesn’t protect anything." },
  { q: "Does the test report match this door?", a: "Same core, size range, glazing and hardware as the one being installed." },
];

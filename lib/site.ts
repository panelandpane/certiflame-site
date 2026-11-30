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
  slug: "sans-1253" | "en-tested";
  navLabel: string;
  eyebrow: string;
  title: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  ratingHeader: string;
  reportHeader: string;
  rows: RangeRow[];
  sideTitle: string;
  sideBody: string[];
  sideList?: string[];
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
    slug: "en-tested",
    navLabel: "EN-tested doors",
    eyebrow: "European certified",
    title: "EN tested fire doors for international specifications",
    intro:
      "Fire doors tested to EN 1634-1 and classified to EN 13501-2, for projects designed to European specifications, multinational clients and consultants who work to EN. Supplied with the full classification evidence.",
    metaTitle: "EN 1634-1 Tested Fire Doors in South Africa",
    metaDescription:
      "Fire doors tested to EN 1634-1 and classified to EN 13501-2, supplied in South Africa with full classification evidence for your project fire engineer.",
    ratingHeader: "EN 13501-2 class",
    reportHeader: "Classification report",
    rows: [
      { type: "Single leaf, solid", rating: "[EI30 / EI60]", thickness: "[MM]", maxSize: "[W × H]", report: "[REPORT NO.]" },
      { type: "Double leaf, solid", rating: "[EI30 / EI60]", thickness: "[MM]", maxSize: "[W × H]", report: "[REPORT NO.]" },
      { type: "Single leaf, vision panel", rating: "[EI30 / EI60]", thickness: "[MM]", maxSize: "[W × H]", report: "[REPORT NO.]" },
    ],
    sideTitle: "Using EN doors in South Africa",
    sideBody: [
      "SA building regulations name SANS 1253 as the deemed-to-satisfy standard. An EN-tested door is normally accepted through the project’s fire design, signed off by the fire engineer and approved by the local authority.",
      "We give your fire engineer the full EN test and classification reports under a non-disclosure agreement, to make that step simple.",
    ],
    docs: [
      { kind: "PDF", title: "Data sheet", note: "Classification, sizes, hardware, finishes", href: "#" },
      { kind: "NDA", title: "Classification report", note: "On request, under a non-disclosure agreement", href: "/contact?topic=test-report" },
      { kind: "PDF", title: "Installation guide", note: "Fixing, gaps, sealing", href: "#" },
      { kind: "DWG", title: "CAD details", note: "Frame and head sections", href: "#" },
    ],
  },
];

export const checklist = [
  {
    q: "Was it tested as a complete assembly?",
    a: "Door leaf, frame and hardware together, to SANS 1253 (or EN 1634-1 where accepted).",
  },
  { q: "Does it arrive as a door-and-frame set?", a: "Not a leaf on its own to be hung in whatever frame is on site." },
  { q: "Is there a permanent label?", a: "Showing the rating and identifying the door. No label is a red flag." },
  { q: "Is there a self-closing device?", a: "A fire door that stays open doesn’t protect anything." },
  { q: "Does the test report match this door?", a: "Same core, size range, glazing and hardware as the one being installed." },
];

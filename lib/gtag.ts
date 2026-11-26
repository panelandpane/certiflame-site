/**
 * Google Ads conversion tracking.
 * Set in Vercel → Settings → Environment Variables:
 *   NEXT_PUBLIC_GADS_ID              e.g. AW-123456789
 *   NEXT_PUBLIC_GADS_QUOTE_LABEL     conversion label for "quote / enquiry sent"
 *   NEXT_PUBLIC_GADS_GUIDE_LABEL     conversion label for "checklist downloaded"
 * If they're not set, nothing is sent (safe during development).
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID;

export function trackConversion(kind: "quote" | "guide") {
  const label =
    kind === "quote" ? process.env.NEXT_PUBLIC_GADS_QUOTE_LABEL : process.env.NEXT_PUBLIC_GADS_GUIDE_LABEL;
  if (typeof window === "undefined" || !window.gtag || !GADS_ID || !label) return;
  window.gtag("event", "conversion", { send_to: `${GADS_ID}/${label}` });
}

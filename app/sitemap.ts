import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/fire-doors/sans-1253", "/fire-doors/en-tested", "/fire-door-checklist", "/verify", "/contact"].map(
    (p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 }),
  );
}

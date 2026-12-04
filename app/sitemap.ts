import type { MetadataRoute } from "next";
import { pages } from "@/lib/pages";
import { IS_LIVE, absoluteUrl } from "@/lib/site";

/** Live mode lists all 12 pages with their last-modified dates. Demo mode lists nothing. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_LIVE) return [];
  return Object.values(pages).map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: new Date(`${p.lastModified}T12:00:00Z`),
    changeFrequency: p.path === "/" ? "monthly" : "yearly",
    priority: p.path === "/" ? 1 : 0.7,
  }));
}

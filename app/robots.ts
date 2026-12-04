import type { MetadataRoute } from "next";
import { IS_LIVE, absoluteUrl } from "@/lib/site";

/** AI crawlers are kept out of the demo by name. */
const AI_BOTS = ["GPTBot", "ClaudeBot", "CCBot", "Google-Extended", "PerplexityBot"];

/**
 * Demo: crawling is allowed so the noindex meta and X-Robots-Tag can be read; no sitemap.
 * Live: everything allowed, sitemap listed.
 */
export default function robots(): MetadataRoute.Robots {
  if (IS_LIVE) {
    return {
      rules: [{ userAgent: "*", allow: "/" }],
      sitemap: absoluteUrl("/sitemap.xml"),
    };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_BOTS, disallow: "/" },
    ],
  };
}

/**
 * The launch switch. Demo is the default and is what the preview deploy runs.
 * Live is only run locally until Hunter launches the site.
 */
export type SiteMode = "demo" | "live";

export const SITE_MODE: SiteMode =
  process.env.NEXT_PUBLIC_SITE_MODE === "live" ? "live" : "demo";

export const IS_LIVE = SITE_MODE === "live";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

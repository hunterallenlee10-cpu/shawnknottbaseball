/**
 * Prebuild guard. In live mode the build fails while any DRAFT comment, placeholder card
 * or "TODO: swap" marker remains. Demo mode only reports the count.
 * ALLOW_DRAFTS=1 skips the failure for local live-mode Lighthouse runs only (see SEO-LAUNCH.md).
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const DIRS = ["app", "components", "lib", "public/llms.txt", "next.config.ts"];
// DRAFT comments, TODO swaps, photo entries still marked draft, and every place a placeholder is used.
const MARKERS = [/\bDRAFT\b/, /TODO: swap/, /<PlaceholderPhoto\b/, /data-placeholder=/, /^\s*draft: "/];
// The placeholder component and its CSS define the look; only their uses count.
const SKIP = /\.test\.ts$|components\/ui\/PlaceholderPhoto\.tsx$/;
// Lines that only describe the rule ("Anything assumed carries a DRAFT comment") are not markers.
const ABOUT_THE_RULE = /carries a DRAFT|DRAFT, placeholder|DRAFT \/ placeholder|every DRAFT/i;

function walk(p, out = []) {
  const abs = join(ROOT, p);
  let st;
  try {
    st = statSync(abs);
  } catch {
    return out;
  }
  if (st.isDirectory()) for (const f of readdirSync(abs)) walk(join(p, f), out);
  else if (/\.(tsx?|mjs|css|txt|md)$/.test(p) && !SKIP.test(p)) out.push(abs);
  return out;
}

const hits = [];
for (const file of DIRS.flatMap((d) => walk(d))) {
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (MARKERS.some((m) => m.test(line)) && !ABOUT_THE_RULE.test(line)) hits.push(`${relative(ROOT, file)}:${i + 1}  ${line.trim().slice(0, 110)}`);
    });
}

const live = process.env.NEXT_PUBLIC_SITE_MODE === "live";
if (live && hits.length && process.env.ALLOW_DRAFTS !== "1") {
  console.error(`\nBuild guard: live mode, but ${hits.length} DRAFT / placeholder / TODO markers remain:\n`);
  for (const h of hits) console.error("  " + h);
  console.error("\nReplace them (SEO-LAUNCH.md) or build in demo mode.\n");
  process.exit(1);
}
console.log(
  `Build guard: ${live ? "live" : "demo"} mode, ${hits.length} DRAFT / placeholder / TODO markers${
    live && hits.length ? " (ALLOW_DRAFTS=1, local run only)" : ""
  }.`,
);

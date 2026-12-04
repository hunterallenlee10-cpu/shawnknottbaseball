/**
 * Playwright screenshots at 1440 and 375. Usage: node scripts/shoot.mjs <outDir> <path> [path...]
 * SHOT_FULL=1 for full-page captures. Reduced motion off, so the hero is captured after Stitch and Sign ends.
 */
import { createRequire } from "node:module";

// Playwright is preinstalled globally in this environment; require() resolves it, ESM import does not.
const { chromium } = createRequire(import.meta.url)("playwright");

const [outDir = "screenshots", ...paths] = process.argv.slice(2);
const BASE = process.env.CHECK_URL || "http://localhost:3000";
const full = process.env.SHOT_FULL === "1";
const browser = await chromium.launch();
for (const [name, viewport, mobile] of [
  ["1440", { width: 1440, height: 900 }, false],
  ["375", { width: 375, height: 812 }, true],
]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  for (const p of paths.length ? paths : ["/"]) {
    await page.goto(BASE + p, { waitUntil: "load" });
    await page.waitForTimeout(2200);
    if (full) {
      // Scroll through so lazy images load, then return to the top.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(800);
    }
    const slug = p === "/" ? "home" : p.replace(/^\//, "").replace(/\//g, "-");
    await page.screenshot({ path: `${outDir}/${slug}-${name}${full ? "-full" : ""}.png`, fullPage: full });
  }
  await ctx.close();
}
await browser.close();
console.log("shots saved to", outDir);

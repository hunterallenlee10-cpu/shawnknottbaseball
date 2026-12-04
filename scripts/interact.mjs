/**
 * Drives the Finder and the Planner in a real browser and saves screenshots.
 * Usage: node scripts/interact.mjs <outDir>
 */
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const out = process.argv[2] || "screenshots";
const BASE = process.env.CHECK_URL || "http://localhost:3000";
const browser = await chromium.launch();
const log = (...m) => console.log(...m);

for (const [name, viewport, mobile] of [
  ["1440", { width: 1440, height: 900 }, false],
  ["375", { width: 375, height: 812 }, true],
]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(BASE + "/", { waitUntil: "load" });

  // Finder: college combo, velo, right away.
  await page.locator("#finder").scrollIntoViewIfNeeded();
  for (const id of ["age-college", "skill-combo", "concern-velo", "timing-now"]) await page.locator(`label[for="${id}"]`).click();
  const book = await page.locator("#finder h3").first().textContent();
  const also = await page.locator("#finder a[href='/arm-care-plus'], #finder a[href='/video-analysis']").count();
  log(name, "finder book first:", book, "| also links:", also);
  await page.locator("#finder").screenshot({ path: `${out}/finder-${name}.png` });

  // Keyboard: arrow keys move within the age group.
  await page.locator("#age-college").focus();
  await page.keyboard.press("ArrowUp");
  log(name, "arrow key moved age to:", await page.locator("input[name=age]:checked").getAttribute("value"));

  // Planner from a "Plan this" style button: the hero primary.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator("section[aria-labelledby=hero-title] button[data-plan]").click();
  await page.waitForSelector("dialog.planner[open]");
  log(name, "planner opened at:", await page.locator("dialog.planner h2").textContent());
  await page.screenshot({ path: `${out}/planner-step-${name}.png` });
  // Finder already knew age, skill and concern, so it should land on the summary.
  const dlg = page.locator("dialog.planner");
  if ((await dlg.locator("h2").textContent()) !== "Here's your first lesson.") {
    await dlg.locator("button[aria-pressed]").first().click();
  }
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/planner-last-${name}.png` });
  if (mobile) {
    const href = await dlg.locator("a[href^='sms:']").first().getAttribute("href");
    log(name, "sms href:", decodeURIComponent(href));
  }
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  log(name, "dialog closed:", !(await page.locator("dialog.planner[open]").count()));
  log(name, "focus back on:", await page.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 40)));
  log(name, "errors:", errors.length ? errors : "none");
  await ctx.close();
}

// Fresh visitor, planner opened from the mobile sticky bar, all three steps.
const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
await page.goto(BASE + "/", { waitUntil: "load" });
await page.locator("[data-sticky-bar] button[data-plan]").click();
const dlg = page.locator("dialog.planner");
await dlg.waitFor();
for (const label of ["High school", "Pitching", "Control and strikes"]) {
  await dlg.locator("button[aria-pressed]", { hasText: label }).first().click();
}
log("fresh flow ends on:", await dlg.locator("h2").textContent());
await dlg.locator("a[href^='sms:']").first().evaluate((a) => a.addEventListener("click", (e) => e.preventDefault()));
await dlg.locator("a[href^='sms:']").first().click();
log("success line:", await dlg.locator("[role=status]").textContent());
await page.screenshot({ path: `${out}/planner-last-375-fresh.png` });
await browser.close();

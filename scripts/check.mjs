/**
 * npm run check: content and markup checks on the built HTML.
 * Needs `npm run build` and a running server (`npm start`). CHECK_URL overrides http://localhost:3000.
 */
import { readFileSync } from "node:fs";

const BASE = (process.env.CHECK_URL || "http://localhost:3000").replace(/\/$/, "");
const biz = readFileSync("lib/business.ts", "utf8");
const pagesSrc = readFileSync("lib/pages.ts", "utf8");
const testi = readFileSync("lib/testimonials.ts", "utf8");

const PHONE = biz.match(/display: "(\(\d{3}\) [^"]+)"/)[1];
const TEL = biz.match(/tel: "(tel:[^"]+)"/)[1];
const SMS = biz.match(/sms: "(sms:[^"]+)"/)[1];
const EMAIL = biz.match(/email: "([^"]+)"/)[1];
const PATHS = [...pagesSrc.matchAll(/path: "([^"]+)"/g)].map((m) => m[1]);
const PLAYERS = [...new Set([...testi.matchAll(/player: "([^"]+)"/g)].flatMap((m) => [m[1], m[1].split(" ")[0]]))];
// First names of players named inside quotes on his page.
PLAYERS.push("Ryan", "Zach", "Cam", "Gavin", "Jaxon", "Troy", "Grady", "Benny", "Kieran", "Finn", "Carter", "Silias");

const decode = (s) =>
  s
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const visibleText = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " "),
  ).replace(/\s+/g, " ");
const attrs = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return m ? decode(m[1]) : null;
};

const live = process.env.NEXT_PUBLIC_SITE_MODE === "live" || process.env.CHECK_LIVE === "1";
const fails = [];
const notes = [];
const fail = (page, msg) => fails.push(`${page}: ${msg}`);

const seen = new Set();
const linkStatus = new Map();
const queue = [...PATHS];
const checked = [];

async function status(path) {
  if (linkStatus.has(path)) return linkStatus.get(path);
  const r = await fetch(BASE + path, { redirect: "follow" });
  linkStatus.set(path, r.status);
  return r.status;
}

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await fetch(BASE + path);
  if (res.status !== 200) {
    fail(path, `status ${res.status}`);
    continue;
  }
  const html = await res.text();
  checked.push(path);
  const text = visibleText(html);

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(path, `${h1s} h1 elements`);

  for (const bad of [/\{\{|\}\}/, /lorem ipsum/i, /Write your text here/i, /undefined|NaN|\[object Object\]/]) {
    if (bad.test(text)) fail(path, `leftover text ${bad}`);
  }
  if (/—|–/.test(text)) fail(path, `em or en dash in text: "${text.match(/.{0,40}[—–].{0,40}/)[0]}"`);
  if (/--/.test(text)) fail(path, `double hyphen in text: "${text.match(/.{0,40}--.{0,40}/)[0]}"`);
  if (/\bMLB pitcher\b/i.test(text)) fail(path, `"MLB pitcher"`);
  for (const w of ["revolutionary", "cutting-edge", "seamless", "elevate", "unparalleled", "elite"]) {
    if (new RegExp(`\\b${w}\\b`, "i").test(text)) fail(path, `hype word "${w}"`);
  }

  // Images: alt, width and height (fill images reserve their box through the parent).
  for (const tag of html.match(/<img\b[^>]*>/g) || []) {
    const alt = attrs(tag, "alt");
    const src = attrs(tag, "src") || "";
    if (alt === null) fail(path, `img without alt: ${src.slice(0, 80)}`);
    const fill = /data-nimg="fill"/.test(tag);
    if (!fill && (!attrs(tag, "width") || !attrs(tag, "height"))) fail(path, `img without width/height: ${src.slice(0, 80)}`);
    for (const name of PLAYERS) {
      if (alt && new RegExp(`\\b${name}\\b`).test(alt)) fail(path, `player name "${name}" in alt: ${alt}`);
    }
    if (alt && /[—–]|--/.test(alt)) fail(path, `dash in alt: ${alt}`);
  }
  for (const tag of html.match(/<[^>]+(aria-label|title)="[^"]*"[^>]*>/g) || []) {
    const v = attrs(tag, "aria-label") || "";
    if (/[—–]|--/.test(v)) fail(path, `dash in aria-label: ${v}`);
  }

  // Phone and email.
  for (const m of text.match(/\(\d{3}\)\s?\d{3}-\d{4}/g) || []) if (m !== PHONE) fail(path, `phone "${m}"`);
  for (const m of html.match(/href="tel:[^"]*"/g) || []) if (m !== `href="${TEL}"`) fail(path, `tel link ${m}`);
  for (const m of html.match(/href="sms:[^"]*"/g) || []) if (!m.startsWith(`href="${SMS}`)) fail(path, `sms link ${m.slice(0, 60)}`);
  for (const m of decode(html).match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g) || []) {
    if (m !== EMAIL && !/^noreply@|@\d|\.(png|jpg|webp|avif|js|css)$/.test(m)) fail(path, `email ${m}`);
  }
  if (/\b\d{3,5}\s+[A-Z][a-z]+\s+(Road|Rd|Lane|Ln|Street|St|Drive|Dr)\b/.test(text)) fail(path, "looks like a street address");

  if (live) {
    for (const bad of [/\bDRAFT\b/, /TODO: swap/, /placeholder-photo/, /data-placeholder/, /\bSample\b/]) {
      if (bad.test(html)) fail(path, `live mode marker ${bad}`);
    }
  }

  // Internal links.
  for (const m of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)[^"]*"/g)) {
    const href = m[1] || "/";
    if (href.startsWith("/_next") || href.startsWith("/images")) continue;
    const s = await status(href);
    if (s !== 200) fail(path, `broken link ${href} (${s})`);
    else if (!seen.has(href) && !PATHS.includes(href) && !href.startsWith("/dev")) queue.push(href);
  }
}

const nf = await fetch(BASE + "/this-page-is-not-here");
if (nf.status !== 404) fail("/this-page-is-not-here", `expected 404, got ${nf.status}`);
else notes.push("404 page returns 404");

console.log(`npm run check against ${BASE} (${live ? "live" : "demo"} rules)`);
console.log(`Pages checked (${checked.length}): ${checked.join(" ")}`);
for (const n of notes) console.log("ok  " + n);
if (fails.length) {
  console.log(`\nFAIL ${fails.length} problem(s):`);
  for (const f of fails) console.log("  " + f);
  process.exit(1);
}
console.log("PASS: one h1 per page, links resolve, no leftovers, no dashes, images have alt and size, phone and email match, no player names in alt.");

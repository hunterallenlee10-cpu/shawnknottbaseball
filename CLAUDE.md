# Shawn Knott Baseball Academy concept site

Front-end-only concept site for Shawn Knott Baseball Academy (Hollywood, MD). Spec: `BUILD-SPEC.md`. Plan and checklist: `implementation_kickstart.md`.

**Re-read the matching part of BUILD-SPEC.md at the start of each phase.**

## Stack
- Next.js 16 (App Router, TypeScript, server components by default), React 19, Tailwind CSS 4 (tokens in the `@theme` block of `app/globals.css`, no JS config)
- Fonts: Big Shoulders Display (display) and Public Sans (body) via `next/font/google`. Two families only.
- Icons: `lucide-react` (stroke 1.75); Facebook and Instagram as inline Simple Icons SVGs
- Unit tests: Vitest (`lib/finder.test.ts`)
- No backend, no database, no API keys. Analytics: `@vercel/analytics` only.

## Commands
- `npm run dev` local dev server
- `npm run build` production build (in live mode the build guard fails on any DRAFT, placeholder or TODO swap marker)
- `npm start` serve the production build (port 3000)
- `npm run lint` ESLint (there is no `next lint` in Next 16)
- `npm test` Vitest unit tests
- `npm run check` content and markup checks on the built HTML (needs a build and a running server, see `scripts/check.mjs`)
- `NEXT_PUBLIC_SITE_MODE=demo|live`, `NEXT_PUBLIC_SITE_URL=...` drive robots, sitemap, llms.txt and the concept line

## Rules that never bend
- Only facts from section 1 of BUILD-SPEC.md, all stored in `lib/business.ts`. Invent nothing.
- Phone exactly "(301) 904-8561", `tel:+13019048561`, `sms:+13019048561`. Email shawnknottbaseball@gmail.com.
- Never publish the street address. Show "Hollywood, MD 20636".
- No lesson prices. Only prices: video analysis $55 one skill, $100 combo (DRAFT).
- Always "minor league" with Orioles ("Former Baltimore Orioles minor league pitcher" or "Orioles MiLB"). Never "MLB pitcher".
- No ratings or review counts beyond "100% recommend (5 reviews)" on Facebook. No `aggregateRating` or `review` JSON-LD.
- No promise to fix or treat injuries. "He looks at what may be contributing."
- Only his real photos from `public/images/raw`. No stock, no AI images, no team, college, league or equipment logos as graphics.
- Never a player's name in alt text or captions.
- **No em dashes and no double hyphens anywhere in copy.** Periods and commas.
- No hype words (revolutionary, cutting-edge, seamless, elevate, unparalleled, elite unless quoting him).
- Anything assumed carries a `// DRAFT` comment or a visible "Sample" label.
- Every action leads to "Plan My First Lesson" (the planner). Call or text is the second path. "Already a player? Book on Swift" only in nav and footer.
- Colours only from the token list. Signature motion only in the hero (Stitch and Sign) and the Finder.
- No file over 500 lines. Commit after every phase.

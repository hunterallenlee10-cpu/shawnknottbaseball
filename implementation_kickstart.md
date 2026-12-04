# Implementation kickstart: Shawn Knott Baseball Academy

Source of truth: `BUILD-SPEC.md`. This file holds the plan, the design tokens and the checklists, and gets ticked as phases finish.

## Installed versions (printed at scaffold)
Next.js 16.5.0, React 19.3.1, Tailwind CSS 4.3.5, Lighthouse 13.7.0 (via npx), Node 22.

## Assets
- All 30 Drive files are in `public/images/raw/` at full size (logos, signature, photos 02 to 29).
- `01-barn-interior-long-view-band-work-BEST.jpg` was **not** in Drive. Temporary hero: `07-arm-care-lifting-area-wood-walls` with `// TODO: swap for 01 barn long view` in `lib/photos.ts`. Drop the file into `public/images/raw/` and flip `HERO_PHOTO` to swap.

## Design tokens ("White Barn and Red Stitch")
| Token | Hex | OKLCH | Role |
|---|---|---|---|
| barn | #F3EFE6 | oklch(95.3% 0.013 86.8) | Page background |
| chalk | #FBF8F2 | oklch(98.0% 0.009 84.6) | Cards |
| board | #231D18 | oklch(23.6% 0.013 61.9) | Dark lab bands |
| ink | #1C1915 | oklch(21.5% 0.009 75.1) | Text on light |
| ink-muted | #5C554B | oklch(45.3% 0.018 76.9) | Secondary text on light |
| board-muted | #C9BFAE | | Secondary text on dark |
| rule | #DCD4C4 | oklch(87.2% 0.023 84.6) | Hairlines |
| trim | #8C2F3C | oklch(44.5% 0.126 15.7) | Primary |
| trim-hover | #72232F | oklch(38.2% 0.111 15.2) | Primary hover |
| stitch | #D7262E | oklch(56.9% 0.210 25.4) | Accent, graphics only |
| stitch-on-board | #EF5A5F | | Accent on dark |
| turf | #3E5A35 | oklch(43.5% 0.067 138.3) | Success |
| error | #A61B1B | | Errors |
| clay | #B4603F | | Decorative rules only |

Tints: trim-50, trim-100, trim-700, board-800, board-900.
Type: Big Shoulders Display (Google now serves it as "Big Shoulders" with an opsz axis; the Display cut is opsz 72, set through `--font-display--font-variation-settings`) 700/800/900, Public Sans 400/500/600. Scale: label, body, lead, h3, h2, h1, display (clamp values in spec section 3).
Material: chalk cards, 1px rule, 4px radius, stitch tick on hover. Dark bands: board with 96px plank lines at 3%.
Spacing: 8px grid, sections 120px desktop / 72px mobile.

## Architecture
- `lib/business.ts` facts, `lib/testimonials.ts`, `lib/pages.ts` metadata, `lib/finder.ts` logic (+ `lib/finder.test.ts`), `lib/photos.ts` photo map with alt text, `lib/site.ts` mode switch.
- `components/sections/*` one file per section, `components/templates/*` inner page shell, `components/finder/*`, `components/planner/*`, `components/ui/*`.
- Client components: Finder, Planner (dialog), rail controls, nav sheet, lightbox, back-to-top, copy button.
- Planner opens from any `<button data-plan="...">` via a tiny event bus (`openPlanner(path)`), so server components can render plan buttons.

## Build order
- [x] Phase 0: assets, BUILD-SPEC.md, CLAUDE.md, git
- [x] Phase 1: scaffold, versions, tokens, fonts, /dev/palette (screenshot and fix), nav, sticky phone bar, footer, home hero with Stitch and Sign
- [x] Review 1: fresh subagent scores the hero, one round of fixes
- [x] Phase 2: Finder + lib/finder.ts + 5 unit tests, planner modal, wired to every button
- [x] Phase 3: rest of the home page
- [x] Phase 4: inner page template, /training, /pitching-lessons, /hitting-lessons, /arm-care-plus (lightbox), /hittrax-games, /video-analysis
- [x] Phase 5: /coach-shawn, /the-barn, /results (filters), /first-lesson (print), /contact, 404
- [x] Phase 6: SEO switch, headers, metadata, JSON-LD, robots, sitemap, llms.txt, OG images, favicon, build guard, SEO-LAUNCH.md, remove /dev/palette
- [x] Phase 7: Lighthouse on production build, live then demo mode, headers proof
- [x] Review 2: fresh subagent re-scores screenshots and audits facts, one round of fixes
- [ ] Phase 8: final checklist, commit, ready for GitHub and Vercel

Each phase ends with: `npm run check`, Playwright screenshots at 1440 and 375, fix the three weakest things, commit, tick the box.

## Final review checklist (spec section 10)
- [ ] Hero sells the job. Stitch and Sign plays once, ends on the signature, headline and button never wait. 375px first screen shows eyebrow, headline, sub, primary button.
- [ ] Named testimonial and Orioles photo inside the first two phone screens.
- [ ] Finder correct for every combination, mouse, touch, keyboard. Five unit tests pass.
- [ ] Every Plan button opens the planner with the right pre-select. Last step honest. Phone, text, Swift, form links work.
- [ ] Every "Things only this business has" item is on the site.
- [ ] Every nav link resolves. Each program page has its own photos, FAQ and testimonial.
- [ ] Zero em dashes, zero `--`, zero stock or AI images, zero logos, zero invented facts, zero player names in alt text.
- [ ] Two fonts, token colours only, motion only in hero and Finder.
- [ ] Keyboard pass on home, Finder, planner. 200% zoom on home and /first-lesson.
- [ ] 375px: no overflow, burger works, sticky bar never covers focus.
- [ ] Demo mode: noindex meta + X-Robots-Tag on pages and images, no sitemap, no llms.txt, concept line. Live mode reverses, build fails on DRAFT.
- [ ] OG images and favicon from his badge.
- [ ] Lighthouse live SEO 100, others 90+, home and one page per type, mobile and desktop.

## Phase notes
- Phase 1: `npm run check` passes on `/` (one h1, no dashes, images sized, phone and email match, 404 returns 404). It fails only on the 11 routes not built yet, as expected. Three weakest things fixed after the first screenshots: (1) stitches read as arrows, redrawn as the badge's fishbone V stitches on a seam line; (2) desktop nav wrapped at 1440, now one line with a stacked Swift link; (3) hero text sat on a bright part of the photo, the board gradient now climbs higher on phones and leans in from the left on desktop, and the signature is larger and meets the seam.
- Helpers: `scripts/serve.sh` restarts the production server, `scripts/shoot.mjs` takes screenshots at 1440 and 375.
- Review 1 (fresh subagent, hero screenshots only): 72/100 (design 28/40, usability 23/30, creativity 14/20, content 7/10). Weakest: (1) Stitch and Sign end state too thin and the signature crossed the seam; (2) photo grade fought the copy and the phone image was soft; (3) primary button lacked contrast on the dark band. Fixed in one round: thicker seam and stitches, the signature now starts where the seam ends with a 175px floor on phones and clears the headline; a stronger left board gradient, desktop crop moved right for the stand-in photo, and `sizes` fixed for portrait screens (the soft phone image came from a source that was too small); a cream inset ring and lift on the primary. Not taken: recolouring his signature cream (the spec keeps it red), rewording the sub copy (spec copy), a flat tint over the photo (the spec forbids a flat veil), demoting the text button (the spec asks for a ghost button).
- Phase 2: Finder (radio cards in fieldsets, arrow keys, live result, stitch progress) and Planner (native dialog, lazy chunk, opened by any `[data-plan]` button through one delegated listener, skips answers the Finder already has). Driven in Playwright by `scripts/interact.mjs`: correct results, arrow keys move within a group, Esc closes and focus returns to the opener, the sms body is exactly the spec's text, the success line shows only after the text link is tapped, no console errors. Three weakest things fixed: progress marks read as arrows (now seam pieces with badge stitches), the planner's "Rather talk?" row scrolled out of view (header and footer now fixed, body scrolls), and Vercel Analytics 404s locally (now only rendered on Vercel). Five unit tests pass. `npm run check` passes on `/`; the only failures are the routes not built yet.
- Phase 3: proof strip, differentiator, bento, Real vs. Feel, Arm Care, testimonial rail, White Barn (with the towns line, DRAFT), three steps, FAQ (native details, answers from section 1 only, in `lib/faqs.ts`), final band. Real proof (Faulcon quote and the Orioles print) lands at about 1,350px on a 375px phone, inside two screens. Three weakest things fixed: the Finder ran very long on phones (age choices now two columns), the bento video tile repeated the Real vs. Feel crop (now cropped on the screen), and two identical "Everything to know" links sat back to back (the FAQ one now reads "More answers on the First Lesson page"). `npm run check` on `/`: no failures other than links to the routes built in Phases 4 and 5.
- Phase 4: inner template (`InnerHeader` with photo, split or chalk variants, `Breadcrumbs`, `Block`, `PlanBand`, `InnerPage` shell with a three-question FAQ per page from `lib/faqs.ts`) and the six program pages. Pitching, hitting, arm care, HitTrax and video copy quotes his own pages (his "MLB technology" becomes "the same technology used by pro and college programs"; the HitTrax page's "Elevate" and "revolutionize" are left out). The training hub has six alternating rows (catching and softball with a labelled placeholder), the membership card (DRAFT) and a pricing block that renders nothing while `business.pricing.enabled` is false. Arm Care Plus has a level masonry grid of 06 to 12 and a lazy lightbox (native dialog, arrows, Home, End, swipe, Esc, focus returns to the photo last viewed), driven in Playwright. Three weakest things fixed: (1) the credential line rendered in lower case ("former baltimore orioles"), now written out properly; (2) the portrait pitcher photo cropped to a torso in the wide header, now a split header on large screens that shows the whole leg lift; (3) the gallery columns ended at different heights, now placed on a grid so every column ends level. Also: the training header uses the group at the racks instead of a cropped portrait, the HitTrax header no longer cuts off heads, and the phone header shade is stronger at the top so breadcrumbs stay readable on bright photos. `npm run check`: all seven built pages pass; failures are only links to the five Phase 5 routes.
- Phase 5: `/coach-shawn` (career timeline as a seam with pinned prints, his facts moved into `business.career` and `business.coaching`, certifications and education strip, four philosophy blocks quoted from his pages, a founder note built only from his sentences and signed with his signature (DRAFT), four coach cards with placeholders (DRAFT)), `/the-barn` (14, four spaces, the full technology ledger, barn rules), `/results` (all 18 testimonials, filter buttons with counts, `?filter=` kept in the address, full list in the HTML), `/first-lesson` (eight plain sections from his FAQ, a sticky contents list, a checklist card that prints alone on one page), `/contact` (call, text, email tiles, the planner inline through a new `inline` mode, the location card with 14, no map, the home final band), and a real 404 ("Foul ball. That page isn't here.") that returns 404. Driven in Playwright: filters and the address, the inline planner to its sms link, the modal planner still opening, print emulation shows only the checklist. Three weakest things fixed: (1) the email tile broke mid-word on /contact, now set in the body face; (2) the barn header showed only legs, crop moved up; (3) the lifting-area card had two short photos and sat out of line with its neighbours, now two portrait crops that match the 4:3 cards. Also renamed "Step 08: Snacks" style labels to plain numbers and added "arrive 15 minutes early" to the steps. `npm run check` now passes on all 12 pages and the 404. `globals.css` split (inner page styles in `app/styles/inner.css`) to stay under 500 lines. The check's email pattern no longer swallows a sentence's full stop.
- Phase 6: `lib/schema.ts` builds the JSON-LD (`SportsActivityLocation` on home and /contact with no street address, `Person` on /coach-shawn, `Service` on the five program pages with offers only on /video-analysis, `BreadcrumbList` on every inner page, no `FAQPage`, no ratings). Validation: validator.schema.org refuses automated POSTs (405), so every block was parsed and checked against the spec's required properties (all pass). `app/robots.ts` and `app/sitemap.ts` follow the switch; `proxy.ts` answers `/llms.txt` with 404 and `X-Robots-Tag` in demo mode. OG images from `lib/og.tsx` (badge, the page's headline in Big Shoulders, a stitch seam, his photo) for all 12 pages; favicon, icon and touch icon cut from the badge. `scripts/build-guard.mjs` runs before every build and in live mode lists 34 open DRAFT and swap markers. `SEO-LAUNCH.md` written. `/dev/palette` removed. Towns line added to /the-barn. Three weakest things fixed: (1) the home share card showed players from behind, now the white barn; (2) the Wix redirects answered 308, now true 301s as the spec asks; (3) "St. Mary's" split across lines in the towns lists, now held together. `npm run check` passes on all 12 pages and the 404.
- Phase 7: Lighthouse 13.7.0 (`npx lighthouse`, CHROME_PATH=/opt/pw-browsers/chromium, headless), production build, five pages, mobile and desktop. Live mode (local, `NEXT_PUBLIC_SITE_URL=http://localhost:3000`, `ALLOW_DRAFTS=1`), Performance / Accessibility / Best Practices / SEO: home 96/100/100/100 mobile, 100/100/100/100 desktop; /pitching-lessons 97 and 100; /coach-shawn 99 and 100; /results 100 and 100; /first-lesson 100 and 100; every other category 100 on every run. Demo mode: the same Performance, Accessibility and Best Practices, SEO 69 everywhere, the only failing audit "Page is blocked from indexing" (is-crawlable). Demo headers: `X-Robots-Tag: noindex, nofollow` on `/`, on a raw image and on `/_next/image`. The live guard exits 1 with 35 markers without `ALLOW_DRAFTS`. Three weakest things fixed: (1) preloaded header photos carried no fetch priority, now `fetchPriority="high"` (home mobile 92 to 97); (2) inner header `sizes` assumed a landscape photo, so phones fetched a 1600px portrait; `sizes` now follows the photo's shape (110vh for landscape, 130vw for a 3:4 portrait), which also fixed a soft coach header on phones; (3) `SEO-LAUNCH.md` now explains `ALLOW_DRAFTS`. Tried and dropped: inlining the 13 KB stylesheet (no gain).
- Review 2 (two fresh subagents, neither saw the build). Juror on all 135 screenshots at 1440 and 375: 80/100 (design 32/40, usability 25/30, creativity 15/20, content 8/10), up from 72 in Review 1. Weakest: (1) photos reused and headlines set over faces on the Hitting, Arm Care Plus and HitTrax headers; (2) ragged button stacks in the closing bands on phones, with the main action the smallest button; (3) the email breaking mid-word on /contact and the planner separated from its intro on phones. Fixed in one round: those three headers now use the split layout (text on the board, photo at right, intro capped to its half), the Video Analysis "Real vs. Feel" band uses the HitTrax screen instead of repeating its hero; the closing band, final call and White Barn buttons stack full width on phones with "Plan My First Lesson" first and Call and Text as an equal pair; the email breaks only before the "@", and on phones the planner sits directly under its intro. Also: the stray "|" on /hitting-lessons, "St. Mary's" held together in the footer. Not taken: "100% recommend, 5 Facebook reviews (Dec 2026)" and "$55 per skill" (both spec wording), Swift on the HitTrax page (the spec says HitTrax booking goes to Swift). Fact audit of every page, title, description, JSON-LD block and alt text against section 1: phone, sms, tel, email, links, prices, career dates, program facts and privacy all correct; no street address, no ratings markup, no player names in alt, no dashes, no hype words. Flags traced back to his own Wix pages (FAQ, safety, Arm Care, HitTrax) were kept. Fixed: the /contact FAQ lower-cased "Washington, DC"; /contact said "Three taps" beside a four-step planner; /results credited every quote to his testimonials page though some come from his Arm Care Plus and home pages; two lines on /coach-shawn were claims of mine ("Coach Shawn leads every program", "The old photos are his"), now removed. Phase 8 keyboard work found the phone sticky bar covering 5 of 60 focus stops on /first-lesson; a small focus listener now nudges the page, 0 real stops covered.

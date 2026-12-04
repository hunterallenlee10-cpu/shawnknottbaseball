# Shawn Knott Baseball Academy: Claude Code Build Prompt

Paste everything below the line into Claude Code, in an empty folder.

---

You are a senior web designer and front-end engineer. Your job is to build an award-level, front-end-only concept website for a real business, **Shawn Knott Baseball Academy**, a private pitching, hitting and player development academy in a white barn in Hollywood, Maryland (St. Mary's County). This is a spec demo that Lee Enterprises Unlimited will show to the owner, Coach Shawn Knott, who asked for it. His current site (shawnknottbaseball.com) is an old Wix build: a stock bat-and-ball header on a stretched turf background, a Wix template line left on the live page ("Collapsible text is great for longer section titles and descriptions... Write your text here..."), an FAQ that lives at the address `/coming-soon-01`, a "More" menu hiding nine pages, a parent asked to "go here" and "here" across two separate systems to book a first lesson, and a testimonials page that ends "More to be added. Under Construction". He also has no Google Business Profile at all: searching his name on Google Maps returns a college ball field. The new site has to make him say "I need this" in the first five seconds. He will most likely open the link on his phone, so the first phone screen matters more than anything else. It must look like a premium heritage training lab that could only exist in Southern Maryland, not an AI template. If you could swap the logo and pass it off as a competitor's site, it is not finished.

**Finish the whole build in this session.** Ordinary obstacles (a port in use, a missing browser for screenshots, an image that will not convert, a Lighthouse run that fails) are yours to diagnose and work through. Do not end by listing what is left or offering to continue. The only planned stop is missing photos, as described in section 0.

**First actions, in this order:** (1) save this entire prompt, unedited, as `BUILD-SPEC.md` in the project root; (2) write a short `CLAUDE.md` with the stack, the commands, the rules that never bend from sections 1 and 8, and the line "Re-read the matching part of BUILD-SPEC.md at the start of each phase"; (3) `git init` and commit; (4) write `implementation_kickstart.md` (section 9). Commit after every phase.

## 0. Get the assets first

All images live in Hunter's Google Drive folder **"Shawn Knott Baseball Academy - Website Demo Assets"**:
https://drive.google.com/drive/folders/1OWaX8ARS1psdgUA7z1bOIHvtev1sLarB

- `photos/` (folder ID `1Kjedq-TgeCrv4Xp1pAqCC4Od6ojmC0zq`): 28 real photos from Coach Shawn's own website, plus his badge logo (two versions) and his real handwritten signature as a transparent PNG. These are the only images allowed on the site.
- `reference-brand (look and feel only, not site images)/` (folder ID `1SCIfQK5yY9tPTrWwkb0lQL37Cfrjf7zZ`): his blue flyer, two social graphics and a watermarked scan of his 1993 Bluefield Orioles card. Read them for wording and attitude. Never put them on the site.
- **One file is not in Drive:** `01-barn-interior-long-view-band-work-BEST.jpg` (the hero, 5712x4284, 7.7 MB) was over the connector's upload limit. Hunter drops it into `public/images/raw/` by hand. If it is not there when you start, build everything else first and use `07-arm-care-lifting-area-wood-walls` as a temporary hero with `// TODO: swap for 01 barn long view` until it appears.

If you have a Google Drive connector, download every file in `photos/` into `public/images/raw/`. If you do not, stop and ask Hunter to drop the `photos/` folder into `public/images/raw/`, then continue. Look at every image yourself before you design, so you know what is in each one.

Keep the source files at full size in `public/images/` and let `next/image` serve the right size per screen: a `sizes` value on every image, AVIF and WebP turned on in `next.config`, and the hero image preloaded with the framework's current preload setting (the older `priority` prop is deprecated in Next.js 16; check the docs you install). Keep the logo and signature as PNG. Every image has width and height set.

### Photo map (what each file is and where it goes)

The barn photos (01 to 13) are huge (5712x4284 or 4284x5712) and can go full bleed anywhere. The old career photos (15 to 21) are scans: big in pixels but soft, so show them small, in black and white or sepia, framed like prints, never full width. The trust photo of the barn exterior (`14`) is only 960x720: cards and half-width only, never full width on desktop. Never stretch a photo past its native size.

| File | Size | What it shows | Use it for |
|---|---|---|---|
| `00-logo-shawn-knott-baseball-academy-red-stitch` | 502x503 | Round SKB badge: SHAWN KNOTT BASEBALL ACADEMY LLC lettering, pitcher figure, red baseball stitches, transparent outside the circle | Nav badge (40px), footer (96px), favicon and touch icon source, OG image. Never larger than about 240px |
| `00-logo-2-shawn-knott-baseball-academy-black` | 703x702 | Same badge in black and white, transparent | One-colour uses on light surfaces |
| `00-logo-3-coach-shawn-signature-red` | 729x329 | **Coach Shawn's real handwritten signature**, red ink, transparent | End point of the hero "Stitch and Sign" motion, sign-off on the founder note on `/coach-shawn`. Max about 360px wide |
| `01-barn-interior-long-view-band-work-BEST` | 5712x4284 | **The best photo.** The whole length of the barn: weathered board walls, netting overhead, green turf lane, a row of athletes doing band work, a coach watching. Deep perspective | **HOME HERO**, full bleed. Also `/the-barn` header |
| `02-pitcher-leg-lift-on-barn-mound` | 3024x4032 | Young pitcher in a blue hoodie at the top of his leg lift on a portable mound inside the barn | `/pitching-lessons` hero, Pitching card |
| `03-coach-shawn-tee-work-red-clay-hittrax-screen` | 4032x3024 | Coach kneeling beside a hitter at the tee on the red clay batting box, HitTrax screen and barn walls behind | `/hitting-lessons` hero, Hitting card |
| `04-video-review-big-screen-slow-motion` | 2048x1536 | Coach and player at a big TV reviewing slow-motion video of a pitch, metrics panel on screen | `/video-analysis` hero, "Real vs. Feel" band on home |
| `05-arm-care-plus-group-orioles-flag` | 5712x4284 | Arm Care Plus group lined up in the barn under an Orioles flag | Arm Care Plus block on home, `/arm-care-plus` header. Proof he is real |
| `06-arm-care-inverted-rows-red-rack` | 5712x4284 | Inverted rows under the red rack on turf | `/arm-care-plus` gallery |
| `07-arm-care-lifting-area-wood-walls` | 5712x4284 | The lifting corner: benches, plates, cable machine, wood walls covered in signs | `/arm-care-plus`, `/the-barn` |
| `08-arm-care-rack-rows-group` | 5712x4284 | Group training at the red racks | `/arm-care-plus` gallery |
| `09-arm-care-lunge-pattern` | 5712x4284 | Long lunge pattern with a dowel | `/arm-care-plus` gallery |
| `10-arm-care-split-squat-dowel` | 4284x5712 | Young athlete in a split squat with a dowel | `/arm-care-plus` gallery (portrait) |
| `11-arm-care-cable-pulldown` | 4284x5712 | Cable pulldowns at the red rack | `/arm-care-plus` gallery (portrait) |
| `12-arm-care-med-ball-overhead` | 4284x5712 | Overhead med ball slam beside the cages | Arm Care card on home and `/training` (portrait) |
| `13-rotation-drill-maryland-flag-hittrax` | 4284x5712 | Rotational drill on the red clay, Maryland flag and HitTrax screen on the wall | `/the-barn` technology section |
| `14-WHITE-BARN-exterior-TRUST` | 960x720 | **The trust photo.** The white barn from the driveway: white walls, red trim, gravel lot, trees | "The White Barn" block on home, `/the-barn`, `/contact`. Contained only |
| `15-bw-pitching-follow-through-newspaper` | 2048x1998 | Black and white newspaper-style photo of a pitcher in follow-through | Coach story on home, `/coach-shawn` timeline. `// DRAFT: confirm it is Shawn, and the year` |
| `16-orioles-portrait-young-shawn` | 687x1014 | Young player in an Orioles home jersey and cap | `/coach-shawn` timeline (1992 to 93), contained. `// DRAFT: confirm Shawn may use this photo` |
| `17-bw-maryland-pitcher-leg-lift` | 1231x1082 | Black and white pitcher in a Maryland jersey at leg lift | `/coach-shawn` University of Maryland years. `// DRAFT: confirm` |
| `18-bw-printers-19-fielding` | 1064x1043 | Black and white fielder in a PRINTERS #19 jersey | `/coach-shawn` semi-pro line (Washington DC Printers). `// DRAFT: confirm` |
| `19-sepia-swing-old-photo` | 913x587 | Old sepia photo of a hitter mid-swing | `/coach-shawn` junior college line. `// DRAFT: confirm who` |
| `20-sepia-little-league-pitcher-young` | 2448x3264 | Sepia photo of a small boy in a striped shirt and sun hat with a glove | `/coach-shawn` "Where it started" (St. Mary's County Little League). `// DRAFT: confirm it is Shawn` |
| `21-sepia-little-league-glove-young` | 2448x3264 | Second childhood photo, boy with glove and ball | Alternate for 20 |
| `22-coach-shawn-youth-hitter-westmont` | 2040x1530 | Coach Shawn in a white polo teaching a young hitter at a tee, Camp Westmont banner behind | `/hitting-lessons` younger players, `/coach-shawn` camps |
| `23-camp-group-bleachers` | 960x720 | Large group of young campers on bleachers | `/coach-shawn` camps (small) |
| `24-youth-throwing-drill-field` | 960x720 | Young players doing a throwing drill on grass | `/pitching-lessons` younger players (small) |
| `25-youth-pitcher-orange-jersey-delivery` | 2048x1639 | Youth pitcher in an orange jersey striding to the plate in a game | `/pitching-lessons`, `/results` |
| `26-covered-outdoor-mound-lesson` | 1536x2048 | Coach working with a pitcher under a covered outdoor mound | `/the-barn` (outdoor mound). `// DRAFT: confirm location` |
| `27-video-analysis-markup-screenshot` | 828x1792 | Phone screenshot: two frames of a pitcher with circle and arrow markup | `/video-analysis` "What you get back", shown inside a phone frame drawn in CSS |
| `28-hittrax-stadium-screen` | 1920x1080 | HitTrax simulator screen showing a big league ballpark | `/hittrax-games` supporting image |
| `29-hittrax-game-night-group` | 1170x1107 | Six teens with bats lined up on the red clay box in front of the HitTrax screen | `/hittrax-games` hero, HitTrax card |

**Never generate, fetch or use stock or AI images.** They make a real business look fake, and Coach Shawn will spot a stranger's barn on his own site instantly. Catching lessons and softball have no photos yet: use a clean labelled placeholder in the design system ("Photo: catching lesson at SKB") or an icon-led card. Do not use team, college or league logos (Orioles, Maryland, MLB) or equipment-maker logos anywhere: name the technology in text only. Many photos show young players: never put a player's name in a caption or alt text.

## 1. Business facts (use only these, invent nothing)

Put every one of these in `lib/business.ts`.

- **Name:** Shawn Knott Baseball Academy. Legal name Shawn Knott Baseball Academy LLC (footer and JSON-LD only). Short form in copy: SKB. The badge reads "SHAWN KNOTT BASEBALL ACADEMY LLC".
- **Owner:** Coach Shawn Knott. Other coaches listed on his booking page: Coach Barry, Coach Logan, Coach Troy (first names only, no bios: `// DRAFT: get last names, roles and photos`).
- **Location:** a 2,400 sq. ft. dedicated training facility, a white barn ("the baseball barn") in Hollywood, MD 20636, St. Mary's County, Southern Maryland. His FAQ says it is "about a 60 minute drive from Washington, DC" and directions are emailed when you register. His booking page lists 25120 Riva Lane. **Show "Hollywood, MD 20636" publicly and keep the street address out of the visible site and JSON-LD** (`// DRAFT: ask Shawn whether to publish the street address`), because his own FAQ chooses to send directions after booking.
- **Hours:** by appointment, year round ("365 days, year-round training" and "Baseball is practiced 12 months out of the year", his words). No fixed hours published. `// DRAFT: confirm hours`
- **Main search phrase:** "pitching and hitting lessons Hollywood MD". Variations: "baseball lessons St. Mary's County", "pitching lessons Southern Maryland", "baseball hitting lessons near Leonardtown MD". Name and phone appear exactly as written here everywhere.
- **Phone (call or text):** (301) 904-8561. Use `tel:+13019048561` and `sms:+13019048561`.
- **Email:** shawnknottbaseball@gmail.com
- **Booking (existing, keep it):** Swift: https://book.runswiftapp.com/facilities/shawn-knott-baseball-academy-llc
- **New Player Info Form (required for every new player):** https://forms.gle/TjFvBhe2Cn78Ky4e6
- **Links:** Facebook https://facebook.com/shawnknottbaseball (about 1.6K followers), Instagram https://instagram.com/shawnknottbaseballacademyllc
- **Experience (his own claims):** "20+ years of combined coaching and teaching experience"; "1,000+ athletes helped" (his Facebook bio); owner of Shawn Knott Baseball Academy LLC since 2017.
- **His playing career (from his own Meet Coach Shawn page):** St. Mary's County Little League, ages 7 to 18. Leonardtown High School, CF and P, 1987 Maryland Class A State Champions; inducted into the Leonardtown High School Baseball Hall of Fame (2017). Charles County Community College (now College of Southern Maryland), All Region Honorable Mention LF, 1989, led the team in home runs. University of Maryland, College Park, Division 1 (ACC), pitcher and outfielder, 1991 and 1992; in 1992 he was second all-time in single-season appearances. Signed as a free agent by the Baltimore Orioles, RHP, 1992. Bluefield Orioles, Advanced Rookie Ball, 1992 and 1993, member of the 1992 Appalachian League Champions. Albany Polecats (GA), Class A spring training, 1993. Retired due to injury, 1993. Also played for the Washington DC Printers (MD/VA/DC semi-pro).
- **His coaching and teaching:** Physical Education teacher, St. Mary's County Public Schools, 2008 to 2023. Simon McNeely Award winner, 2014. Maryland Physical Education Demonstration School designation, Evergreen Elementary. Pitching coach, Eleanor Roosevelt High School (1993). Baseball Director and head pitching and hitting coach, Camp Westmont (PA), 2016 and 2017. Head coach, 2019 St. Mary's County Babe Ruth 12U All-Stars, Maryland State runner-up. Head coach, Southern Maryland Aces 12U and Aces Baseball Club 13U (2018 to 2020); CBA 12U Open 2019 Tournament Champions. Education: BA Sociology 1992 and BS Physical Education 2008, University of Maryland; MA in Education, La Salle University; coursework in biomechanics, motor learning, exercise physiology, sports psychology, anatomy, and care and prevention of athletic injuries.
- **Certifications:** Driveline Pitching Certified, Rapsodo Pitching Certified (his booking page and Facebook).
- **Technology in the barn:** TrackMan, HitTrax, Rapsodo, Blast Motion, ultra high-speed Edgertronic cameras, Viewpoint slow-motion capture, big-screen video review. Machines for BP: Hack Attack, Iron Mike.
- **Who he trains:** ages 8 and up. Travel ball, rec ball, high school, college. Baseball pitching, baseball and softball hitting, baseball and softball catching, infield, outfield, mental game.
- **Services and programs:**
  1. Private lessons, one on one, 30 or 60 minutes: pitching, hitting (baseball and fastpitch softball), catching, general instruction. Small groups on request.
  2. First lesson rule (his booking page, in short): book 60 minutes for each skill you come in for, so he can assess and get reps. Pitching and hitting together: the Pitch/Hit Combo Hour, or preferably the 90 minute pitch/hit combo. New customers pay online for the first lesson.
  3. Memberships: new, three months at a time ("Take the guesswork out of it. Commit, train and develop."). `// DRAFT: confirm what a membership includes`
  4. **Arm Care Plus** (Arm Care + Athletic Lifting), a player development program for pitchers and hitters: enters its 5th year in fall 2026, runs month to month September to February, meets 2x per week in groups of 6 to 12, sign up a month at a time, spots limited, contact before September. No refunds for missed classes.
  5. **HitTrax 3v3 and 4v4 games**: small-group games in big league stadiums on the HitTrax simulator. Parents can play with or against the kids. "Think Top Golf." Bring a bat and helmet.
  6. **BP Days and Nuke Nights**: hitting groups off the Hack Attack, Iron Mike, tees and coach toss; lots of reps; ages 11 and up; register ahead, no drop-ins. Plus occasional events: Father vs Son Night, Coaches vs Coaches Night, winter tournaments.
  7. **Online or in-person video analysis**: a 5 to 15 minute recorded breakdown with markup tools; you are told which angles to film. Published price: **$55** one skill, **$100** hitting and pitching combo ("Special Limited Offer"). In person available at a different price. `// DRAFT: confirm the offer is still running`
  8. Skills and mechanics assessment (part of the first lesson).
- **Lesson prices:** not published on his site ("Rates Competitive. View Prices Here" links to Swift). Show no lesson prices. The pricing block (section 4a) is switched off until he supplies them.
- **Payment policy (his words, shortened):** credit card and Venmo carry a 3.75% convenience fee; cash has none and is due before the lesson. Cancellations, no-shows or reschedules inside 24 hours are charged in full. Late arrivals still end at the scheduled time.
- **First lesson facts (his FAQ):** the first lesson is mostly evaluation: Coach Shawn assesses the player, explains what he sees and the outlook, with some reps. Fill out the New Player Info Form first. Arrive 15 minutes early. Pitchers bring a glove, cap and sneakers or turf shoes. Hitters bring a bat, helmet (C-flap strongly encouraged) and batting gloves. No cleats, no metal spikes, no molded cleats. No Crocs or sandals. Loose athletic clothes, layers for the season (the barn is warm in summer, cold in winter). Bring water. Parents watch quietly and talk with the coach before or after, not during. Siblings stay quiet and off the equipment. Everyone stays 6 feet back from nets and cages. A waiver is signed in Swift. Drinks and bars on site, $1 to $3, cash or Venmo.
- **How he works (the differentiator), in his words:** "Blending old school with a new school perspective." "If you want someone to simply tell you how good you are, I'm probably not your guy. If you want the truth about what you need to do to reach your true potential, then let's talk." "I'm demanding, but I keep it fun." "Real vs. Feel": what a player feels he is doing versus what the video shows. "Really I'm in the business of people building." Teaching players "to become your own coach". Arm and shoulder health first: "pain-free, consistent, power pitching."
- **His own lines you can reuse:** "Anything is possible, if you are willing to work for it." "Every athlete is different, and every flower in the field blooms when it's ready." "Stop guessing and get it fixed." "It's a really hard game." "Get good. Now." "Hitter vs. swinger." "Trust the process." (from a parent).
- **Reviews:** no Google Business Profile exists (checked 3 Dec 2026). Facebook shows "100% recommend (5 reviews)" (seen 3 Dec 2026). His site carries 13 named parent and player testimonials with town, team and level, no dates. Use these real ones, word for word, trimmed only for length, attributed as they appear, with the source line "From the SKB testimonials page":
  - "Coach Shawn is completely on another level with his instruction... I tell everyone I meet about him!" Lenwood Faulcon, Dad, Waldorf, MD.
  - "Ryan saw a 5 mph bump in pitching velocity and a 7 mph bump in hitting exit velocity in just over 2 months of training with Coach Shawn." Mike Noe, Dad, Leonardtown, MD (Arm Care Plus).
  - "My son Troy has been a student of Coach Shawn for over seven years and there is no doubt that Shawn's coaching has had a direct impact on his on-field success." Barry Smith, Dad and Assistant Varsity Coach, Leonardtown High School. Player: Troy Smith, Leonardtown HS Varsity, 2024 Maryland Class 4A State Champions.
  - "Coach Shawn isn't the cheapest guy in town, but he's worth every penny! The value is off the charts." Natalie Collins, Mom.
  - "Best investment we made vs a $400 bat." Dustin Allan, Dad, Leonardtown, MD.
  - "My arm and shoulder have never felt better!" Jaxon Lee, Jr., 2-way pitcher and hitter, Calvert High School.
  - "He analyzes every movement to professional detail and made it clear and actionable." Ethan Ledig, Leonardtown, MD, University of Maryland Club Team.
  - "From not being able to make his middle school team through grades 7 and 8, to making the Leonardtown High School JV team the past two years is all a credit to Shawn Knott." Chris Raley, Dad, Hollywood, MD.
  - Full texts and the rest are on https://www.shawnknottbaseball.com/past-customers. Copy them exactly into `lib/testimonials.ts`, keep the attributions as he published them, and keep the player's name only where his page shows it.
- **Do not claim:** any star rating or review count other than the Facebook line above; "MLB pitcher" or "former Orioles pitcher" without "minor league" (he pitched in the Orioles minor league system: write "Former Baltimore Orioles minor league pitcher" or "Orioles MiLB"); "MLB technology" as if MLB endorses him (say "the same technology used by pro and college programs"); any college commitments, draft picks or player stats not quoted in a testimonial; the street address; lesson prices; injury treatment or diagnosis (he looks at "what may be contributing" to arm pain; never promise to fix an injury); his former teammates' names.
- **Conflicts to leave off:** hours (Swift shows hours, Facebook says "Always open"; use "by appointment"); street address (see Location).

## 2. The ONE goal

Every visitor action leads to **"Plan My First Lesson"**. That button opens the **First Lesson Planner** (section 5). Calling or texting (301) 904-8561 is the always-visible second path, because baseball parents text the coach. Returning families get one small secondary link, "Already a player? Book on Swift", in the nav and footer only. No newsletter, no email capture, no other competing buttons.

## 3. Design direction: "White Barn and Red Stitch"

A white barn on a gravel lot in St. Mary's County, with a big league lab inside. The outside is warm barn paint, weathered boards and red trim; the inside is turf, red clay and screens full of spin rates. The page should feel like walking from the driveway into the barn: calm, honest, a little old school, then suddenly very serious about data. It is emphatically not another black-and-red velocity gym page. Every benchmark site in this niche is dark; this one is light, and that is the point.

**Colours, as tokens by role** (write them in OKLCH in the Tailwind 4 `@theme` block with the hex in a comment beside each; all neutrals are tinted warm, no pure black, no pure white):

| Token | Hex | OKLCH | Role and share |
|---|---|---|---|
| `--color-barn` | `#F3EFE6` | `oklch(95.3% 0.013 86.8)` | Page background, barn paint. About 60% of the page |
| `--color-chalk` | `#FBF8F2` | `oklch(98.0% 0.009 84.6)` | Cards and raised surfaces |
| `--color-board` | `#231D18` | `oklch(23.6% 0.013 61.9)` | Dark "inside the lab" bands (technology, Real vs. Feel, final call). About 25% |
| `--color-ink` | `#1C1915` | `oklch(21.5% 0.009 75.1)` | Body text and headlines on light |
| `--color-ink-muted` | `#5C554B` | `oklch(45.3% 0.018 76.9)` | Secondary text on light |
| `--color-board-muted` | `#C9BFAE` | | Secondary text on the dark bands |
| `--color-rule` | `#DCD4C4` | `oklch(87.2% 0.023 84.6)` | 1px borders and hairlines |
| `--color-trim` | `#8C2F3C` | `oklch(44.5% 0.126 15.7)` | **Primary**: barn trim red, sampled from his barn's trim (`#883848`) and deepened. The "Plan My First Lesson" button, active states, links |
| `--color-trim-hover` | `#72232F` | `oklch(38.2% 0.111 15.2)` | Primary hover and pressed |
| `--color-stitch` | `#D7262E` | `oklch(56.9% 0.210 25.4)` | **Accent**: the red of the stitches on his badge. Only the hero stitch line, the signature, the Finder's progress stitches and tiny markers. About 5%. Never body text |
| `--color-stitch-on-board` | `#EF5A5F` | | Stitch red when it sits on the dark band |
| `--color-turf` | `#3E5A35` | `oklch(43.5% 0.067 138.3)` | Success (planner done state), small turf details |
| `--color-error` | `#A61B1B` | | Form errors |
| `--color-clay` | `#B4603F` | | Red clay, decorative only (thin rules, the batter's box lines), never text |

Each brand hue gets three tints and shades for section variety (`trim-50/100/700`, `board-800/900`), not new colours.

**Contrast pairs (checked):** ink on barn 15.3:1, ink on chalk 16.5:1, ink-muted on barn 6.4:1, chalk text on trim button 7.7:1, trim on barn 7.1:1, barn text on board 14.5:1, board-muted on board 9.2:1, stitch on barn 4.35:1 (large text and graphics only), stitch-on-board on board 5.0:1, turf on barn 6.7:1. Recheck every pair you add.

**Photos against the palette:** his barn photos are warm wood, green turf and red clay, which sit naturally on barn paint and board brown. Overlay on photos: a bottom-up gradient of `--color-board` from 85% to 0% opacity over the lower half, never a flat grey veil. The old career photos are shown in true black and white or their own sepia, on chalk cards with a 1px rule and a 6px chalk border, like prints pinned to a board.

**Phase 1 starts with a palette board** at `/dev/palette` (removed before hand-back): every swatch with its token name, a primary button and its hover, a card, a paragraph of body text, a dark band with text, and photo `01` with its overlay. Screenshot it, look at it, and fix anything muddy or harsh before building pages.

**Type (2 families, `next/font/google`, swap):**
- Display: **Big Shoulders Display** (700, 800, 900). Tall, condensed, ballpark-signage heritage, the opposite of the round sans every AI site uses. Headlines, numbers, eyebrows set in its 700 weight with 0.04em tracking.
- Body: **Public Sans** (400, 500, 600). Plain, sturdy, very readable for parents. Use `font-variant-numeric: tabular-nums` for any numbers in the technology section.
- Type scale, each a `clamp()` with rem bounds and the ceiling no more than 2.5 times the floor: label `clamp(0.8125rem, 0.78rem + 0.15vw, 0.875rem)`; body `clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)`; lead `clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)`; h3 `clamp(1.375rem, 1.2rem + 0.8vw, 1.875rem)`; h2 `clamp(2rem, 1.6rem + 1.8vw, 3.25rem)`; h1 `clamp(2.75rem, 2rem + 3.6vw, 5.5rem)`; display `clamp(3.25rem, 2.2rem + 5vw, 7.5rem)`. Body line height 1.6, display 0.95. Text blocks max about 66 characters wide. The hero headline must fit with its longest word whole at 375px.

**Material:** "pinned to the barn board". Cards are chalk with a 1px `--color-rule` border, 4px radius (barns are square), and a thin stitch-red tick in the top left corner on hover only. Dark bands use the board colour with a very faint vertical plank texture drawn in CSS (repeating 1px lines at 3% opacity, 96px apart), never an image.

**Spacing:** 8px grid. Section padding 120px desktop, 72px mobile.

**Icons:** `lucide-react` for interface icons, one stroke width (1.75). Facebook and Instagram are inline SVGs from Simple Icons. No emoji, no shield icons.

**Motion:** signature motion in two places only: the hero "Stitch and Sign" and the First Lesson Finder. Everything else: hover and press states, plus free CSS scroll reveals (a 12px rise and fade, inside `@media (prefers-reduced-motion: no-preference)` and an `@supports (animation-timeline: view())` check, so unsupported browsers just show the content) and native View Transitions between pages. Nothing ever starts invisible without that guard. No loading intro, no custom cursor, no scroll-jacking, no smooth-scroll library.

**Layout variety:** a full-bleed photo hero, then an asymmetric two-column story (coach), a dark full-width band (lab and technology), a bento grid (training programs, unequal tile sizes), a horizontal testimonial rail, and a split section for the barn. Never four identical cards in a row down the page.

**What the best sites in this niche do, and how this one beats them** (patterns only, in our own words):
1. The first step sits in the hero with its facts printed under it (length, what happens). Do the same: under the button print "First lesson: 60 minutes per skill. Mostly evaluation, some reps."
2. The facility and technology are proof, always tied to what the player learns. Name each tool in text with one line on what it tells the player.
3. The coach's background sits high on the page. Beat them: tell it as a story with his real photos, from Little League in St. Mary's County to the Orioles system and back to a barn in Hollywood, not a bullet list.
4. Each lesson type has its own page and its own search title. Do the same.
5. The newest ones are static and light, with a type-led headline over one real, darkened facility photo, one display family at very large sizes, and instant tap quizzes. Build exactly that way.
6. Dated patterns to avoid: page-builder fade-ins from blank, stat counters nobody can check, logo walls of colleges and pro teams, three or more fonts, grey text on black.
7. Where they are all weak, and where SKB wins: (a) every one is a dark gym that could be anywhere; this one is unmistakably a barn in Southern Maryland; (b) none answers the parent's first question, "Which lesson do we book first, and what do we bring?"; the Finder does; (c) testimonials elsewhere are anonymous quotes; his carry the player's town, team and level.

**Things only this business has (all required):**
- His real handwritten signature, signing itself at the end of the hero stitch line.
- The red stitches from his own badge, used as the site's one graphic language.
- The white barn with red trim, and the line "The white barn is SKB." (from his booking page) on the barn block.
- His own phrase "Old school. New school." as the hero headline, and "Real vs. Feel" as a named section.
- The path from St. Mary's County Little League to Leonardtown's 1987 state title, Maryland, the Orioles system, 15 years teaching PE in St. Mary's County schools, and back to coaching here.
- Arm Care Plus entering its 5th year, September to February, 2x a week, groups of 6 to 12.
- HitTrax games "Think Top Golf" with parents against kids.
- The parent rules he cares about: no sideline coaching, no cleats or Crocs, 6 feet from the nets.
- Real local towns in the testimonials: Leonardtown, Hollywood, California, Waldorf, Chesapeake Beach, Annapolis.

## 4. Page structure (site map and page specs, compact multi-page)

**Why this shape:** the top-ranked lesson sites give each lesson type its own page, parents compare before they commit, and Coach Shawn already has real material and real photos for every page below. Build each page type once as a template driven by `lib/business.ts` and `lib/pages.ts`.

| Path | h1 (eyebrow + headline inside one h1) | Job |
|---|---|---|
| `/` | "Pitching and hitting lessons in Hollywood, MD" + "Old school. New school." | Win the first five seconds, route to the Finder |
| `/training` | "Baseball and softball training in Southern Maryland" + "Pick your path." | Hub linking every program page |
| `/pitching-lessons` | "Pitching lessons in Hollywood, MD" + "Pain-free, consistent, power pitching." | Pitching |
| `/hitting-lessons` | "Baseball and softball hitting lessons in Hollywood, MD" + "Become a hitter, not a swinger." | Hitting, softball, catching |
| `/arm-care-plus` | "Arm Care Plus in Southern Maryland" + "Train like a ballplayer, not for a beach body." | The program |
| `/hittrax-games` | "HitTrax games and BP nights in Hollywood, MD" + "Think Top Golf, in a big league park." | Fun and reps |
| `/video-analysis` | "Online pitching and hitting video analysis" + "Real vs. Feel." | Remote and in person analysis |
| `/coach-shawn` | "Coach Shawn Knott, pitching and hitting coach in Hollywood, MD" + "From the Orioles system back to the barn." | Story, philosophy, coaches |
| `/the-barn` | "Indoor baseball training facility in Hollywood, MD" + "The white barn is SKB." | Facility and technology |
| `/results` | "Baseball lesson reviews from Southern Maryland parents" + "Ask the families." | All testimonials |
| `/first-lesson` | "Your first baseball lesson at SKB in Hollywood, MD" + "No surprises on day one." | FAQ, what to bring, policies |
| `/contact` | "Contact Shawn Knott Baseball Academy in Hollywood, MD" + "Call or text Coach Shawn." | Contact |

**Nav (sticky, slim, chalk at 92% with backdrop blur, 1px rule below):** badge (40px) plus "SKB" in Big Shoulders 800 on the left. Links: Training (with a simple disclosure listing the five program pages), Coach Shawn, The Barn, Results, First Lesson. Right: "(301) 904-8561" tap-to-call with a phone icon, the small text link "Already a player? Book on Swift", and the "Plan My First Lesson" button. Mobile: a burger opens a full-screen chalk sheet with 56px rows, and a sticky bottom bar on phones only: [Call] [Text] [Plan My First Lesson], 56px tall, with safe-area padding. The bar must never cover a focused element: add `scroll-padding-bottom` equal to its height.

### Home `/`

**1. Hero (make this the best section on the site).**
- Full-bleed `01` (barn long view), `object-position: 50% 60%`, with the board gradient on the lower 60%. Height `min(92svh, 860px)`. Text sits bottom left on desktop, bottom on phones.
- **Signature motion, "Stitch and Sign":** after the headline paints, a single stitch-red SVG path draws itself left to right under the headline in about 1.1s: a gently curved seam line made of short V-shaped stitch marks, like the red stitches on his badge, ending at the right where his real signature (`00-logo-3-coach-shawn-signature-red`) reveals with a left-to-right clip mask over 0.5s. Total about 1.6s, plays once per session (sessionStorage flag, wrapped in try/catch). Draw it with CSS `stroke-dashoffset` (no library). Under reduced motion, the stitch and signature are simply there. The headline and buttons are visible from the first instant and never fade in.
- `<h1>`: eyebrow span (Public Sans 600, label size, barn colour, 0.08em tracking) "Pitching and hitting lessons in Hollywood, MD"; headline span (Big Shoulders 900, display size, barn colour) **"Old school."** then a line break and **"New school."**
- Sub (lead size, barn colour, max 34ch): "A former Orioles minor league pitcher, a white barn in St. Mary's County, and the same tech pro and college programs train with. For ballplayers 8 and up."
- Buttons: "Plan My First Lesson" (trim, opens the planner) and "Text Coach Shawn" (ghost, barn outline, `sms:` with the body "Hi Coach Shawn, I have a question about lessons for my player.").
- Printed under the buttons, label size: "First lesson: 60 minutes per skill. Mostly evaluation, some reps." Then three facts separated by thin stitch marks: "20+ years coaching and teaching" | "1,000+ athletes helped" | "Driveline Pitching Certified".
- On a 375px phone the first screen shows, in order: the eyebrow, both headline lines, the sub, the primary button. The text button and facts may sit just below. The stitch line runs under "New school." and the signature sits at its right end.

**2. Proof strip (inside the first two phone screens):** a chalk band directly under the hero with one real testimonial, large: "Coach Shawn is completely on another level with his instruction. I tell everyone I meet about him!" Lenwood Faulcon, Dad, Waldorf, MD, and beside it a small framed `16` (the Orioles portrait) with the caption "Coach Shawn, Bluefield Orioles, 1992 to 93" and the line "100% recommend, 5 Facebook reviews (Dec 2026)". Link: "Read every family's story" to `/results`.

**3. The First Lesson Finder (the show-stopper).** Full spec in section 4b.

**4. "Old school. New school." (the differentiator), a split section.** Left: `15` (black and white follow-through) and `20` (the sepia Little League boy), small, overlapping like prints. Right: h2 "The truth about your player." Copy, his words lightly cut: "If you want someone to simply tell you how good you are, I'm probably not your guy. If you want the truth about what you need to do to reach your true potential, then let's talk. I'm demanding, but I keep it fun." Then a three-line timeline with stitch dividers: "Leonardtown High, 1987 state champions" / "University of Maryland, Division 1" / "Baltimore Orioles organization, 1992 to 93". Link: "Coach Shawn's full story" to `/coach-shawn`.

**5. Training bento.** h2 "Pick your path." Five tiles of unequal size: Pitching (large, `02`), Hitting (large, `03`), Arm Care Plus (tall, `12`, with "5th year, Sept to Feb"), HitTrax games (`29`), Video analysis (`04`, with "$55 per skill online"). Each tile links to its page ("Pitching lessons", never "Learn more") and has a small "Plan this" button that opens the planner with that path pre-selected.

**6. Real vs. Feel (dark board band).** `04` large on the left, right column h2 "Real vs. Feel." with his line: "Many times what a player feels they are doing is, in fact, not what they are actually doing at all." Under it the technology list as a clean two-column ledger in tabular type, each with one plain line: TrackMan (pitch metrics: spin, movement, release); Edgertronic and Viewpoint (high-speed video from several angles); HitTrax (exit velocity, launch angle, distance); Rapsodo; Blast Motion (bat sensor swing data). Link: "See the barn and the tech" to `/the-barn`.

**7. Arm Care Plus feature.** Wide `05` (group under the flag), then h2 "Prepare the body for baseball." Facts as four chips: "5th year" / "September to February" / "2x per week" / "Groups of 6 to 12". The Mike Noe quote about 5 mph and 7 mph. Buttons: "Arm Care Plus details" (link) and "Plan this" (planner with Arm Care pre-selected).

**8. Testimonial rail.** Horizontal scroll-snap rail of 6 real testimonials (cards with quote, name, role, town, the player's team and level where his page shows it). Arrow buttons plus native swipe. Source line under it: "From the SKB testimonials page."

**9. The White Barn (proof he is real), split section.** `14` (barn exterior) contained at half width with a 6px chalk frame, beside: h2 "The white barn is SKB." Copy: "A 2,400 sq. ft. dedicated training facility in Hollywood, MD, St. Mary's County. About an hour from Washington, DC. Training 12 months a year, by appointment. Directions come with your booking confirmation." Buttons: "Plan My First Lesson" and "Call (301) 904-8561".

**10. How the first lesson works (3 steps):** 1. "Fill out the New Player Info Form" (external link, opens in a new tab with an icon and visually hidden "opens in a new tab"). 2. "Book your first lesson on Swift: 60 minutes per skill." 3. "Show up 15 minutes early with your gear. Coach Shawn evaluates, explains, and you leave with a plan." Link: "Everything to know before day one" to `/first-lesson`.

**11. FAQ (6 questions, accordion with native `<details>`):** What happens at the first lesson? How long should the first lesson be? What should my player bring and wear? Can I watch? Where are you? What ages do you train? Answer only from section 1. Link to `/first-lesson` for the rest.

**12. Final call band (board):** `07` behind at 30% under the board overlay. "Anything is possible, if you are willing to work for it." with his signature under it. Buttons "Plan My First Lesson" and "Call (301) 904-8561".

**13. Footer:** badge, "Shawn Knott Baseball Academy LLC", "Hollywood, MD 20636 · St. Mary's County", phone large, "Text Coach Shawn" link, email, "Training by appointment, year round", page links, "Already a player? Book on Swift", "New Player Info Form", Facebook and Instagram icons with `aria-label`s. Small line "© 2026 Shawn Knott Baseball Academy LLC". On its own line, demo mode only: **"Concept preview by Lee Enterprises Unlimited."**

### 4a. Inner page templates

Every inner page: a 56svh header with its photo and the board gradient (or a chalk header for `/first-lesson`, `/results` and `/contact`), breadcrumbs (Home / Training / Page) with `BreadcrumbList`, the h1 from the table, a first paragraph that says what it is and where, then its own sections, a three-question FAQ unique to that page, a "Plan this" band that opens the planner pre-selected, and the footer. Inner pages stay calm: no signature motion.

- **`/training` hub:** five large program rows (photo left, copy right, alternating), plus a catching and fastpitch softball row with a labelled placeholder. Memberships card: "Train consistently, develop more. Three months at a time." `// DRAFT: membership details`. A **pricing block switched off** by `business.pricing.enabled = false`; when he supplies numbers it shows "from $X" per lesson length. Until then it renders nothing.
- **`/pitching-lessons`:** hero `02`. Sections: "What we work on" (his list: throwing strikes, throwing with intent, spotting the fastball, mixing and shaping off-speed, pitch shaping with TrackMan, holding runners, "pitching backwards", arm care and warm-up). "Arm and shoulder pain" (his words: the arm and shoulder injury epidemic, pitchers chasing velo too young; he looks at what may be contributing during lessons; add "If your player is hurt right now, see a doctor first." `// DRAFT: confirm wording`). "Younger pitchers" with `24` and `25`. Certifications line: Driveline Pitching Certified, Rapsodo Pitching Certified. The Luke Emory testimonial (control issues, compared with a national remote program; cut the program's name to "a national remote pitching program").
- **`/hitting-lessons`:** hero `03`. Sections: "Hitter vs. swinger" (his hitting philosophy, cut by half). "What we measure" (HitTrax and Viewpoint, Blast Motion). "Fastpitch softball and catching" (placeholder photo). "Younger hitters" with `22`. Testimonials: Carter Mullins (Ryan Mullins, Dad), Finn Allan (Dustin Allan, Dad).
- **`/arm-care-plus`:** hero `05`. The four fact chips. "Why it exists" (his strength, flexibility and mobility deficits at ages 11, 12, 13+, in his words, cut). "It helps hitters too." "What a session looks like" (yoga, plyometrics, ground force, arm care, body weight and age appropriate lifting; learning the gym). A masonry gallery of `06` to `12` with keyboard and swipe lightbox. Testimonials: Jaxon Lee Jr., Bob and Melissa Barrick, Mike Noe, Alicia Reece. Note: "Spots are limited. Contact Coach Shawn before September. No refunds for missed classes."
- **`/hittrax-games`:** hero `29`, `28` beside it. "3v3 and 4v4 HitTrax games" (big league parks, parents with or against kids, bring a bat and helmet). "BP Days and Nuke Nights" (ages 11+, register ahead, no drop-ins, Hack Attack and Iron Mike). "Other nights" (Father vs Son, Coaches vs Coaches, winter tournaments: `// DRAFT: confirm current schedule`). Booking goes to Swift.
- **`/video-analysis`:** hero `04`. "How it works" (you film the angles he asks for, he sends a 5 to 15 minute narrated breakdown with markup). `27` inside a CSS phone frame titled "What you get back". Price card: "$55 one skill, $100 hitting and pitching" with `// DRAFT: confirm the Special Limited Offer is still running`. In-person option: "Available at a different price, limited availability."
- **`/coach-shawn`:** a vertical timeline with the career photos as pinned prints: Little League (`20`), Leonardtown 1987 (text only), junior college home runs (`19`), Maryland (`17`), semi-pro Printers (`18`), Bluefield Orioles 1992 to 93 (`16`, `15`), retired by injury 1993, PE teacher 2008 to 2023 (Simon McNeely Award 2014), SKB 2017 to now. Then "Coaching philosophy" in four short blocks from his page: Mentorship, The mental game, Life lessons ("I'm in the business of people building"), Blending new and old. A first-person founder note from his own sentences, signed with `00-logo-3-coach-shawn-signature-red` (`// DRAFT: confirm wording with Shawn`). "The coaches": Coach Shawn, Coach Barry, Coach Logan, Coach Troy as named placeholder cards with no invented detail.
- **`/the-barn`:** hero `01` (or `07`), then `14` and the line "The white barn is SKB." Spaces: cages and mound, red clay batting box, lifting area (`07`, `13`), covered outdoor mound (`26`, DRAFT). The technology ledger in full. Rules strip: 6 feet from nets, no cleats, bring water, warm in summer and cold in winter.
- **`/results`:** every testimonial from his page, as a filterable grid (Pitching, Hitting, Arm Care, Younger players), each card with name, role, town, the player's team and level. No dates (none are published), no stars. Facebook line at the top.
- **`/first-lesson`:** all FAQ content in plain sections: Before you come (form, Swift, pay online for the first lesson), What happens, What to bring (pitchers, hitters), What not to wear, Parents and siblings, Safety, Cancellations and payment, Snacks. A printable checklist card ("Print this list") using a print stylesheet.
- **`/contact`:** three tiles (Call, Text, Email), the planner embedded inline, a card with "Hollywood, MD 20636, St. Mary's County. About an hour from Washington, DC. Directions are emailed when you book." and `14`, no map embed (no public street address), the final band and footer.

### 4b. The First Lesson Finder (the show-stopper)

h2 "Which lesson should we book first?" Sub: "Four taps. You get the exact first lesson, what to bring, and the two links you need."

A chalk panel, two columns on desktop (questions left, live result right), one column on phones with the result sliding up under the last answer. Progress is a row of four stitch marks that turn stitch red as each answer is chosen (this is the second motion piece: each stitch draws in 200ms). All options are large radio cards (min 56px), full keyboard support, arrow keys within a group.

1. **Who is training?** Ages 8 to 10 / Ages 11 to 13 / High school / College.
2. **What are we working on?** Pitching / Hitting (baseball) / Hitting (fastpitch softball) / Pitching and hitting / Catching.
3. **What's going on right now?** Wants to throw harder / Control and strikes / Arm or shoulder hurts when throwing / Not hitting the ball hard / Getting ready for tryouts / Just wants to get better.
4. **When?** Right away / This fall or winter (September to February) / Before spring season.

**Result card (instant, no contact form in front of it):**
- **Book this first** (Big Shoulders, h3): mapped from question 2: Pitching to "60 minute pitching lesson"; Hitting to "60 minute hitting lesson"; Softball hitting to "60 minute softball hitting lesson"; Pitching and hitting to "90 minute pitch and hit combo (or the Pitch/Hit Combo Hour)"; Catching to "60 minute catching lesson". Under it: "Coach Shawn uses the first lesson to assess your player and explain what he sees. After that you can switch to 30 minutes or keep 60."
- **Also worth a look**, rules: Arm Care Plus if age is 11 to 13, high school or college and (pitching, or the arm answer, or wants to throw harder) or the timing is fall and winter: "Arm Care Plus: Sept to Feb, 2x a week, groups of 6 to 12. Spots are limited." BP Days and Nuke Nights if age is 11 or older and hitting is chosen and the timing is before spring or tryouts. Online video analysis ($55) if the player is college age or the family picks "Right away" and lives far (add a small "We're more than an hour away" checkbox under question 4 that triggers it).
- **If the arm answer is chosen:** a calm note: "Tell Coach Shawn about the pain on the New Player Info Form. He looks at what may be contributing during the lesson. If your player is hurt right now, see a doctor first." (`// DRAFT: confirm wording`)
- **Your two steps:** "1. Fill out the New Player Info Form" (external link) and "2. Book it on Swift" (external link). Both open in new tabs.
- **Bring this:** the gear list for the chosen skill from section 1, plus "No cleats or Crocs. Water. Arrive 15 minutes early."
- **Buttons:** "Text my plan to Coach Shawn" (on phones: `sms:` with a prefilled body built from the four answers; on desktop: "Copy my plan" to the clipboard with a visible "Copied" state, plus an email link with the same body) and "Call (301) 904-8561".
- **Fallback:** if the two-column live layout misbehaves on any width, render the four questions as a stacked form and the result as a card below it. The logic in `lib/finder.ts` is plain data plus a pure function, unit-tested with five cases.
- The planner modal (section 5) reuses the same `lib/finder.ts`.

## 5. The First Lesson Planner (the conversion engine)

Every "Plan My First Lesson" and "Plan this" button opens it. A modal (`<dialog>` with focus trap, Esc to close, body scroll lock), three tap-only steps, each with a "Rather talk? Call or text (301) 904-8561" row at the bottom:

1. Who is training (age bands as above), pre-filled when known.
2. What are we working on (pre-selected by the tile or page that opened it: Pitching, Hitting, Softball hitting, Pitching and hitting, Catching, Arm Care Plus, HitTrax games, Video analysis).
3. What's going on (the six answers above), optional.

**Last step, honest:** the summary (the same "Book this first" result and two steps as the Finder) and one primary button that names the real action: on phones **"Text my request to Coach Shawn"** (an `sms:` link with the body: "Hi Coach Shawn, I'm planning a first lesson. Player: [age]. Working on: [skill]. Going on: [answer]. Sent from your website."), with "Open Swift to book" and "New Player Info Form" beside it. On desktop the primary is "Copy my request" with an email link. Nothing reaches him until the visitor taps one of those, so no fake "Request sent" screen: the success line "Opened your messages. Hit send and Coach Shawn will get it." appears only after the text link is tapped. Never ask for the same thing twice.

## 6. Tech and file rules

- Install the current stable releases, print the installed versions, and read the upgrade notes for those major versions before writing code. At this date that means **Next.js 16, React 19, Tailwind CSS 4**. Known changes: route `params` and `searchParams` are Promises and must be awaited; the `middleware` file is now `proxy`; `next lint` is gone, so run ESLint directly; Tailwind 4 keeps tokens in a CSS `@theme` block, not a JS config.
- App Router, TypeScript, server components by default. Only the Finder, the planner, the testimonial rail controls, the nav sheet and the lightbox are client components, each loaded when first needed. No animation library is needed: the stitch drawing is CSS. If you do use `motion` (`motion/react`), load it lazily for those two pieces only.
- `lucide-react` for interface icons; social icons are inline Simple Icons SVGs.
- Design tokens (colours, fonts, type scale, spacing, radius) are CSS variables in the `@theme` block, so the palette and two-font limit are enforced by the token list.
- One component file per section in `components/sections/`, page templates in `components/templates/`, plus `components/finder/` and `components/planner/`. No file over 500 lines.
- All facts in `lib/business.ts`, testimonials in `lib/testimonials.ts`, page metadata in `lib/pages.ts`, finder logic in `lib/finder.ts`.
- Fully responsive at 375, 768, 1024 and 1440, no horizontal scroll.
- **Speed budgets** (production build, Lighthouse phone profile): largest image within 2.5s, layout shift under 0.1, response to taps within 200ms.
- **Accessibility, WCAG 2.2 AA:** semantic landmarks, skip link, alt text from the photo map (no player names), visible 2px trim focus rings with 2px offset, base text 16px, tap targets 44px (never under 24px), the sticky bar never covers keyboard focus, the testimonial rail and lightbox work with buttons and arrow keys as well as swipe, the planner never asks for the same thing twice, zoom is never blocked. Radio groups in the Finder have proper `fieldset` and `legend`.
- A "Back to top" button after 1.5 screens. A real 404 page ("Foul ball. That page isn't here.") that returns 404.
- **Link preview:** Open Graph and Twitter `summary_large_image`, a generated 1200x630 `og-image.png` per page via `next/og`: barn paint background, the badge, the page h1 headline in Big Shoulders, a strip of the page's photo, and a stitch line. Favicon and Apple touch icon from the red-stitch badge.
- No backend, no database, no API keys, no analytics beyond `@vercel/analytics`.

## 7. SEO: built to score 100 at launch

This is a demo, but its SEO is finished, not postponed. His current Wix site was never set up properly for search, and he has no Google Business Profile, so this site is built to be ready the day he says yes. Target: **Lighthouse SEO 100 in live mode**, and 90 or higher (aim for 95+) on Performance, Accessibility and Best Practices. Lighthouse 13 also reports Agentic Browsing as information only. Print the Lighthouse version you used.

**The launch switch.** `NEXT_PUBLIC_SITE_MODE` (`demo`, the default, or `live`) and `NEXT_PUBLIC_SITE_URL`.
- **Demo mode:** robots meta `noindex, nofollow`; an `X-Robots-Tag: noindex, nofollow` header on every response (pages, images, files), set in `next.config` headers; `app/robots.ts` allows crawling so the tag can be read, lists no sitemap, and disallows AI crawlers by name (GPTBot, ClaudeBot, CCBot, Google-Extended, PerplexityBot); `app/sitemap.ts` returns nothing; no `llms.txt` is served; the concept footer line shows.
- **Live mode:** `index, follow`, no `X-Robots-Tag`, the sitemap lists all 12 pages with real last-modified dates, `llms.txt` is served, the concept line is hidden, and **a build guard fails the build** if any `DRAFT` comment marker, placeholder card or `// TODO: swap` remains.
- The deployed demo stays in demo mode. Live mode is only run locally until Hunter launches it. Never show crawlers anything different from visitors.
- Expected scores: live mode SEO 100. Demo mode SEO about 69, with "Page is blocked from indexing" the only failing audit. That is intended.

**Words in the right places** (titles counted, 50 to 60 characters is a display guideline). Home: Title: `Pitching & Hitting Lessons in Hollywood, MD | Shawn Knott`. All pages:
- `/` "Pitching & Hitting Lessons in Hollywood, MD | Shawn Knott"
- `/training` "Baseball Training Programs in Southern MD | Shawn Knott"
- `/pitching-lessons` "Pitching Lessons in Hollywood, MD | Shawn Knott Baseball"
- `/hitting-lessons` "Hitting Lessons in Hollywood, MD | Shawn Knott Baseball"
- `/arm-care-plus` "Arm Care Plus Program, Southern MD | Shawn Knott Baseball"
- `/hittrax-games` "HitTrax Games and BP Nights, Hollywood MD | Shawn Knott"
- `/video-analysis` "Online Pitching and Hitting Video Analysis | Shawn Knott"
- `/coach-shawn` "Coach Shawn Knott, Orioles MiLB Pitcher | Hollywood, MD"
- `/the-barn` "The White Barn: Baseball Training Facility, Hollywood MD"
- `/results` "Parent Reviews and Player Results | Shawn Knott Baseball"
- `/first-lesson` "Your First Lesson: What to Know | Shawn Knott Baseball"
- `/contact` "Contact Shawn Knott Baseball Academy | Hollywood, MD"
- Home meta description: "Private pitching and hitting lessons in Hollywood, MD from a former Orioles minor league pitcher. Ages 8 and up. Plan your first lesson in four taps." Write a unique 150 to 160 character description for every other page in the same pattern: what, where, one action.
- Exactly one server-rendered `<h1>` per page with the service and the place (table in section 4). The badge is never the h1. Headings step down in order.
- The first paragraph under each hero says what it is and where. Name and phone as text in the footer and on `/contact`, exactly as in section 1. Towns written out as text somewhere on the home page and `/the-barn`: Hollywood, Leonardtown, California, Mechanicsville, Lexington Park, Waldorf, St. Mary's County, Calvert County, Charles County (`// DRAFT: confirm the towns he draws from`).
- Every link says where it goes (no bare "Learn more" or "Click here"); icon-only links get `aria-label`s; anything that opens the planner is a `<button>`.
- `<html lang="en">`, viewport tag, valid robots file, self-referencing canonical on every page built from `NEXT_PUBLIC_SITE_URL`, no hreflang.

**Structured data (JSON-LD, server-rendered):**
- `SportsActivityLocation` (a LocalBusiness subtype) for the academy: name, legalName, telephone, email, url, logo, image (`01`, `14`), `address` with `addressLocality: Hollywood`, `addressRegion: MD`, `postalCode: 20636`, `addressCountry: US` and no street address, `areaServed` (St. Mary's County, Calvert County, Charles County), `sameAs` (Facebook, Instagram), `founder` as a `Person` (Shawn Knott) with `jobTitle` "Pitching and Hitting Coach".
- `Service` on each program page (provider, areaServed, `offers` only on `/video-analysis` with the $55 and $100 prices while that DRAFT stands, and nowhere else).
- `Person` on `/coach-shawn`.
- `BreadcrumbList` on every inner page.
- `FAQPage` is optional (Google retired FAQ rich results in May 2026). Keep the visible FAQs; add the markup only if it matches them word for word.
- **Never** `aggregateRating` or `review` markup, even for the real testimonials: Google does not show stars for reviews a business publishes about itself. Testimonials stay plain attributed text.
- Validate every block (schema.org validator if reachable, otherwise parse and check required properties) and say which you did.

**Plumbing:** `app/robots.ts` and `app/sitemap.ts` driven by the switch; `public/llms.txt` written in Markdown (a top `#` heading, short sections, proper links), served in live mode only.

**`SEO-LAUNCH.md`** in the repo root:
- Set `NEXT_PUBLIC_SITE_MODE=live` and `NEXT_PUBLIC_SITE_URL=https://www.shawnknottbaseball.com` in Vercel, redeploy, confirm robots meta, header and sitemap.
- **Create his Google Business Profile first.** He has none. Use the exact name "Shawn Knott Baseball Academy", phone (301) 904-8561, the website, and a category close to what he does (check the list when creating, for example "Baseball club" or "Sports school"); decide with him whether to show the barn address or run it as a service-area profile. Link it to the home page.
- Page-by-page 301 redirects from every old Wix address, never all to the home page. Build them now in `next.config` (they are harmless in demo mode): `/coaching-and-teaching-experience` to `/coach-shawn`; `/playing-experience` to `/coach-shawn`; `/about` to `/coach-shawn`; `/life-lessons` to `/coach-shawn`; `/hitting-philopsophy` to `/hitting-lessons`; `/develop-the-athlete-weekly-classes` to `/arm-care-plus`; `/about-3` to `/hittrax-games`; `/about-7` to `/video-analysis`; `/skills-assessment` to `/first-lesson`; `/coming-soon-01` to `/first-lesson`; `/safety` to `/first-lesson`; `/info-sheet` to `/first-lesson`; `/rates` to `/training`; `/past-customers` to `/results`; `/indoor-facility` to `/the-barn`; `/photo-gallery` to `/the-barn`; `/contact-info` to `/contact`; `/stop-dipping-your-shoulder` to `/pitching-lessons`; `/merchandise` and `/premium-content-members-only` to `/` (`// DRAFT: ask if the store and members content continue`).
- Update the same name and phone on Facebook, Instagram, Swift, Apple Business, Bing Places and Yelp.
- After the switch: request indexing in Search Console, submit the sitemap in Search Console and Bing Webmaster Tools, confirm the host's bot protection is not blocking search or AI search crawlers, retire the preview address.
- Replace every DRAFT and placeholder (the build guard will list them).
- One honest line for the owner: "The site is technically complete. Ranking from here depends mostly on your Google Business Profile, your Google reviews, links and listings."

## 8. Copy rules (strict)

- **No em dashes or double hyphens anywhere.** Periods and commas.
- Short, plain, confident. Sound like a former pro pitcher and 15-year PE teacher who tells parents the truth, not a marketing agency. Use his own sentences wherever possible and cut them by half.
- No hype words ("revolutionary", "cutting-edge", "seamless", "elevate", "unparalleled", "elite" unless quoting him). No invented stats, no review counts beyond the Facebook line, no awards beyond section 1, no prices beyond video analysis.
- Anything assumed carries a `// DRAFT` comment or a visible "Sample" label.

## 9. Build order (follow it, and tick the boxes)

`implementation_kickstart.md` holds this plan, the design tokens and the checklist in section 10. Build one phase at a time. At the end of every phase: run `npm run check`, print its result, take Playwright screenshots at 1440 and 375 (install the browser with `npx playwright install chromium`; if it cannot install, use `npx lighthouse --screenEmulation` captures or say plainly what you checked instead), look at them yourself, fix the three weakest things, commit, tick the box. Never regenerate the whole project to fix one section.

**`npm run check`** tests what a script can: exactly one h1 per page; no broken internal links; no leftover template braces, lorem or "Write your text here"; no em dashes or `--` in rendered text; alt text and width and height on every image; every phone number and email in the built HTML matches `lib/business.ts`; no player names in alt text; in live mode, no DRAFT, placeholder or `// TODO: swap` markers.

- [ ] Phase 1: scaffold, print versions, tokens, fonts, the `/dev/palette` board (screenshot and fix), nav, sticky phone bar, footer, and **the home hero with Stitch and Sign** (polish it on mobile first until it is the best thing on the site)
- [ ] **Review 1:** a fresh subagent that has not seen the build scores the hero screenshots as an award juror would (design 40, usability 30, creativity 20, content 10) and names the three weakest things. One round of fixes, no more.
- [ ] Phase 2: the First Lesson Finder with `lib/finder.ts` and its five unit tests, then the planner modal reusing it, wired to every button with the right pre-selects
- [ ] Phase 3: the rest of the home page (proof strip, differentiator, bento, Real vs. Feel, Arm Care, rail, White Barn, steps, FAQ, final band). The home page is finished and polished before any inner page starts
- [ ] Phase 4: inner page templates, then `/training`, `/pitching-lessons`, `/hitting-lessons`, `/arm-care-plus` (with lightbox), `/hittrax-games`, `/video-analysis`
- [ ] Phase 5: `/coach-shawn` timeline, `/the-barn`, `/results` with filters, `/first-lesson` with print styles, `/contact`, 404
- [ ] Phase 6: everything in section 7: switch, headers, titles and descriptions, h1s, JSON-LD (validated), robots, sitemap, `llms.txt`, OG images, favicon, build guard, `SEO-LAUNCH.md`. Remove `/dev/palette`
- [ ] Phase 7: Lighthouse on a production build (`next build` then `next start`, never the dev server), mobile and desktop, on the home page and one page of each type (`/pitching-lessons`, `/coach-shawn`, `/results`, `/first-lesson`). Live mode first, locally, with `NEXT_PUBLIC_SITE_URL=http://localhost:3000`: SEO 100, the rest 90+. Then demo mode: SEO about 69 with only the indexing audit failing. Use `npx lighthouse` (point `CHROME_PATH` at Playwright's Chromium if needed). Print the real numbers. Never estimate a score. Print the response headers of `/` and of one image in demo mode to prove the `X-Robots-Tag`
- [ ] **Review 2:** a fresh subagent re-scores the full set of screenshots the same way and runs a fact audit: every number, name, claim and price on the built pages checked against section 1. One round of fixes, no more.
- [ ] Phase 8: final checklist, commit, ready for a GitHub push and a Vercel import as its own project (demo mode, address containing "skb-concept" or "preview", never imitating his domain)

## 10. Final review checklist

- [ ] The hero alone would sell the job. Stitch and Sign plays once, ends on his real signature, and the headline and button never wait for it. At 375px the eyebrow, headline, sub and primary button are visible without scrolling.
- [ ] Real proof (a named testimonial and the Orioles photo) sits inside the first two phone screens.
- [ ] The Finder gives a correct, instant result for every combination and works with mouse, touch and keyboard; its five unit tests pass.
- [ ] Every "Plan My First Lesson" and "Plan this" button opens the planner with the right pre-select. The last step is honest. Phone, text, Swift and form links work.
- [ ] Every item in "Things only this business has" is on the site.
- [ ] Every nav link resolves. No page is thin or built on guesses. Each program page has its own photos, its own FAQ and its own testimonial.
- [ ] Zero em dashes, zero `--`, zero stock or AI images, zero team or equipment logos, zero invented facts, zero player names in alt text.
- [ ] Max 2 fonts, colours only from the token list, signature motion only in the hero and the Finder, no cursor effects or loading intro.
- [ ] Keyboard-only pass through the home page, the Finder and the planner. 200% zoom pass on home and `/first-lesson`.
- [ ] 375px: no overflow, burger works, sticky bar works and never covers focus.
- [ ] Demo mode serves `noindex, nofollow` in the meta and the `X-Robots-Tag` header on pages and images, no sitemap, no `llms.txt`, the concept line. Live mode reverses all of it, and its build fails while any DRAFT remains.
- [ ] OG images and favicon are his badge, not a framework default.
- [ ] Lighthouse: live mode SEO 100, the other three 90+, on home and one page of each type, mobile and desktop.

## 11. When you finish

Print: the installed versions; the local URL; the Lighthouse version and scores for all four categories in both modes, mobile and desktop, for each page tested; the response headers of `/` and one image in demo mode; the structured-data validation result; the title, description and h1 of every page; the last `npm run check` output; both reviewers' scores and what you fixed. Save desktop and mobile screenshots of the hero, the Finder (with a result showing), the planner's last step, `/coach-shawn` and `/arm-care-plus` in `screenshots/`. Then list every DRAFT, placeholder and TODO Coach Shawn needs to confirm or supply: whether to publish the street address, hours, lesson prices for the pricing block, membership details, whether the $55 and $100 video offer still runs, last names, roles and photos for Coaches Barry, Logan and Troy, confirmation of each career photo (who, year, permission for the Orioles portrait and newspaper photos), the hero photo 01 if it was missing, catching and softball photos, the towns he draws from, the arm pain wording, the event schedule, and the store and members pages.

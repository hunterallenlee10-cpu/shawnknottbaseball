# SEO launch checklist

The demo runs in demo mode: `noindex, nofollow` everywhere, no sitemap, no `llms.txt`. Nothing below happens until Coach Shawn says yes.

## 1. Clear the drafts first

Run the guard. It lists every DRAFT comment, placeholder photo and `TODO: swap` left in the code, with file and line:

```bash
NEXT_PUBLIC_SITE_MODE=live node scripts/build-guard.mjs
```

A live build fails until that list is empty. `ALLOW_DRAFTS=1` skips that failure for local live-mode Lighthouse runs only; never set it in Vercel. Each item is a question for Coach Shawn (street address, hours, towns, other coaches, career photos, video analysis prices, and so on).

## 2. Flip the switch

In Vercel, set these for Production and redeploy:

- `NEXT_PUBLIC_SITE_MODE=live`
- `NEXT_PUBLIC_SITE_URL=https://www.shawnknottbaseball.com`

Then confirm on the live address:

- Page source shows `<meta name="robots" content="index, follow">`.
- `curl -I https://www.shawnknottbaseball.com/` shows no `X-Robots-Tag` header.
- `/sitemap.xml` lists all 12 pages.
- `/robots.txt` allows all crawlers and points to the sitemap.
- `/llms.txt` returns the Markdown file, not a 404.
- The concept line is gone from the footer.
- Canonical tags point at `https://www.shawnknottbaseball.com/...`.

## 3. Create his Google Business Profile

He has none, and this matters more than anything on the site.

- Name exactly: **Shawn Knott Baseball Academy**
- Phone: **(301) 904-8561**
- Website: `https://www.shawnknottbaseball.com/`
- Category: pick the closest from Google's list when creating it, for example "Baseball club" or "Sports school".
- Decide with him whether to show the barn address or run it as a service-area profile covering St. Mary's, Calvert and Charles counties. His own FAQ sends directions only after booking, so a service-area profile may suit him.
- Add his real barn and lesson photos, the same ones on the site.
- Link the profile to the home page.

## 4. Old Wix addresses

Page-by-page 301 redirects are already in `next.config.ts`, so every old Wix link lands on the matching new page, never all on the home page:

| Old Wix path | New page |
| :- | :- |
| `/coaching-and-teaching-experience`, `/playing-experience`, `/about`, `/life-lessons` | `/coach-shawn` |
| `/hitting-philopsophy` | `/hitting-lessons` |
| `/develop-the-athlete-weekly-classes` | `/arm-care-plus` |
| `/about-3` | `/hittrax-games` |
| `/about-7` | `/video-analysis` |
| `/skills-assessment`, `/coming-soon-01`, `/safety`, `/info-sheet` | `/first-lesson` |
| `/rates` | `/training` |
| `/past-customers` | `/results` |
| `/indoor-facility`, `/photo-gallery` | `/the-barn` |
| `/contact-info` | `/contact` |
| `/stop-dipping-your-shoulder` | `/pitching-lessons` |
| `/merchandise`, `/premium-content-members-only` | `/` (DRAFT: ask if the store and members content continue) |

## 5. Same name and phone everywhere

Update these to read exactly "Shawn Knott Baseball Academy" and "(301) 904-8561", with the new website:

- Facebook
- Instagram
- Swift
- Apple Business Connect
- Bing Places
- Yelp

## 6. After the switch

- Google Search Console: verify the domain, submit `/sitemap.xml`, request indexing for the home page and the program pages.
- Bing Webmaster Tools: submit the same sitemap (you can import from Search Console).
- Check the host's bot protection (Vercel firewall or attack mode) is not blocking Googlebot, Bingbot or AI search crawlers. Live mode's robots file allows them.
- Retire the preview address so it stops competing with the real one.

## 7. What is already done in the code

- Unique title, 150 to 160 character description and one `<h1>` with the service and the place on every page.
- Self-referencing canonical on every page, built from `NEXT_PUBLIC_SITE_URL`.
- JSON-LD: `SportsActivityLocation` (no street address), `Person` on `/coach-shawn`, `Service` on each program page (offers only on `/video-analysis`), `BreadcrumbList` on every inner page. No ratings or review markup.
- Open Graph images for every page, made from his badge and his photos. Favicon and touch icon from the badge.
- `llms.txt` written and ready.

## One honest line for Coach Shawn

The site is technically complete. Ranking from here depends mostly on your Google Business Profile, your Google reviews, links and listings.

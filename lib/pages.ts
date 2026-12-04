/**
 * Page metadata: titles, descriptions, the h1 (eyebrow + headline inside one h1),
 * the header photo and breadcrumb parent. One entry per route.
 */
import type { PhotoKey } from "./photos";
import type { Skill } from "./finder";

export type PageKey =
  | "home"
  | "training"
  | "pitching"
  | "hitting"
  | "armcare"
  | "hittrax"
  | "video"
  | "coach"
  | "barn"
  | "results"
  | "firstLesson"
  | "contact";

export type PageMeta = {
  path: string;
  nav: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  photo: PhotoKey;
  /** Inner header style: photo header, or calm chalk header. */
  header: "photo" | "chalk";
  parent?: PageKey;
  plan?: Skill;
  lastModified: string;
};

const MOD = "2026-12-04";

export const pages: Record<PageKey, PageMeta> = {
  home: {
    path: "/",
    nav: "Home",
    title: "Pitching & Hitting Lessons in Hollywood, MD | Shawn Knott",
    description:
      "Private pitching and hitting lessons in Hollywood, MD from a former Orioles minor league pitcher. Ages 8 and up. Plan your first lesson in four taps.",
    eyebrow: "Pitching and hitting lessons in Hollywood, MD",
    headline: "Old school. New school.",
    photo: "barnInterior",
    header: "photo",
    lastModified: MOD,
  },
  training: {
    path: "/training",
    nav: "Training",
    title: "Baseball Training Programs in Southern MD | Shawn Knott",
    description:
      "Pitching, hitting, softball, catching, Arm Care Plus, HitTrax games and video analysis at a barn in Hollywood, MD. Pick your path and plan a first lesson.",
    eyebrow: "Baseball and softball training in Southern Maryland",
    headline: "Pick your path.",
    photo: "rackRows",
    header: "photo",
    parent: "home",
    lastModified: MOD,
  },
  pitching: {
    path: "/pitching-lessons",
    nav: "Pitching lessons",
    title: "Pitching Lessons in Hollywood, MD | Shawn Knott Baseball",
    description:
      "One on one pitching lessons in Hollywood, MD from a Driveline certified former Orioles minor league pitcher. Strikes, intent, arm care. Plan your first lesson.",
    eyebrow: "Pitching lessons in Hollywood, MD",
    headline: "Pain-free, consistent, power pitching.",
    photo: "pitcherLegLift",
    header: "photo",
    parent: "training",
    plan: "pitching",
    lastModified: MOD,
  },
  hitting: {
    path: "/hitting-lessons",
    nav: "Hitting lessons",
    title: "Hitting Lessons in Hollywood, MD | Shawn Knott Baseball",
    description:
      "Baseball and fastpitch softball hitting lessons in Hollywood, MD, measured with HitTrax and high-speed video. Ages 8 and up. Plan your first hitting lesson.",
    eyebrow: "Baseball and softball hitting lessons in Hollywood, MD",
    headline: "Become a hitter, not a swinger.",
    photo: "teeWork",
    header: "photo",
    parent: "training",
    plan: "hitting",
    lastModified: MOD,
  },
  armcare: {
    path: "/arm-care-plus",
    nav: "Arm Care Plus",
    title: "Arm Care Plus Program, Southern MD | Shawn Knott Baseball",
    description:
      "Arm Care Plus in Hollywood, MD: arm care and athletic lifting for pitchers and hitters, Sept to Feb, 2x a week, groups of 6 to 12. Ask before September.",
    eyebrow: "Arm Care Plus in Southern Maryland",
    headline: "Train like a ballplayer, not for a beach body.",
    photo: "armCareGroup",
    header: "photo",
    parent: "training",
    plan: "armcare",
    lastModified: MOD,
  },
  hittrax: {
    path: "/hittrax-games",
    nav: "HitTrax games",
    title: "HitTrax Games and BP Nights, Hollywood MD | Shawn Knott",
    description:
      "3v3 and 4v4 HitTrax games in big league parks, plus BP Days and Nuke Nights, at the SKB barn in Hollywood, MD. Parents can play too. Grab a spot on Swift.",
    eyebrow: "HitTrax games and BP nights in Hollywood, MD",
    headline: "Think Top Golf, in a big league park.",
    photo: "hittraxGroup",
    header: "photo",
    parent: "training",
    plan: "hittrax",
    lastModified: MOD,
  },
  video: {
    path: "/video-analysis",
    nav: "Video analysis",
    title: "Online Pitching and Hitting Video Analysis | Shawn Knott",
    description:
      "Online pitching or hitting video analysis from Coach Shawn Knott in Hollywood, MD. Film the angles, get a 5 to 15 minute marked-up breakdown. $55 per skill.",
    eyebrow: "Online pitching and hitting video analysis",
    headline: "Real vs. Feel.",
    photo: "videoReview",
    header: "photo",
    parent: "training",
    plan: "video",
    lastModified: MOD,
  },
  coach: {
    path: "/coach-shawn",
    nav: "Coach Shawn",
    title: "Coach Shawn Knott, Orioles MiLB Pitcher | Hollywood, MD",
    description:
      "Coach Shawn Knott: St. Mary's County Little League, Leonardtown 1987 state champs, Maryland, the Orioles minor leagues, 15 years teaching PE. Meet your coach.",
    eyebrow: "Coach Shawn Knott, pitching and hitting coach in Hollywood, MD",
    headline: "From the Orioles system back to the barn.",
    photo: "outdoorMound",
    header: "photo",
    parent: "home",
    lastModified: MOD,
  },
  barn: {
    path: "/the-barn",
    nav: "The Barn",
    title: "The White Barn: Baseball Training Facility, Hollywood MD",
    description:
      "A 2,400 sq. ft. indoor baseball training barn in Hollywood, MD with TrackMan, HitTrax, Rapsodo and high-speed video. See the cages, the mound and the lab.",
    eyebrow: "Indoor baseball training facility in Hollywood, MD",
    headline: "The white barn is SKB.",
    photo: "barnInterior",
    header: "photo",
    parent: "home",
    lastModified: MOD,
  },
  results: {
    path: "/results",
    nav: "Results",
    title: "Parent Reviews and Player Results | Shawn Knott Baseball",
    description:
      "Real reviews from Southern Maryland baseball parents and players, with towns, teams and levels. Pitching, hitting and Arm Care Plus results from SKB lessons.",
    eyebrow: "Baseball lesson reviews from Southern Maryland parents",
    headline: "Ask the families.",
    photo: "youthPitcher",
    header: "chalk",
    parent: "home",
    lastModified: MOD,
  },
  firstLesson: {
    path: "/first-lesson",
    nav: "First Lesson",
    title: "Your First Lesson: What to Know | Shawn Knott Baseball",
    description:
      "Your first baseball lesson at SKB in Hollywood, MD: what happens, what to bring and wear, parent rules, safety and payment. Print the checklist before day one.",
    eyebrow: "Your first baseball lesson at SKB in Hollywood, MD",
    headline: "No surprises on day one.",
    photo: "teeWork",
    header: "chalk",
    parent: "home",
    lastModified: MOD,
  },
  contact: {
    path: "/contact",
    nav: "Contact",
    title: "Contact Shawn Knott Baseball Academy | Hollywood, MD",
    description:
      "Call or text Coach Shawn Knott at (301) 904-8561, or email. Shawn Knott Baseball Academy, Hollywood, MD 20636, St. Mary's County. Plan your first lesson here.",
    eyebrow: "Contact Shawn Knott Baseball Academy in Hollywood, MD",
    headline: "Call or text Coach Shawn.",
    photo: "barnExterior",
    header: "chalk",
    parent: "home",
    lastModified: MOD,
  },
};

export const PROGRAM_PAGES: PageKey[] = ["pitching", "hitting", "armcare", "hittrax", "video"];

export const NAV_PAGES: PageKey[] = ["coach", "barn", "results", "firstLesson"];

/**
 * First Lesson Finder and Planner logic. Plain data plus one pure function.
 * Rules come from BUILD-SPEC.md sections 4b and 5. Shared by the Finder and the Planner.
 */
import { business } from "./business";

export type Age = "8-10" | "11-13" | "hs" | "college";
export type Skill =
  | "pitching"
  | "hitting"
  | "softball"
  | "combo"
  | "catching"
  | "armcare"
  | "hittrax"
  | "video";
export type Concern = "velo" | "control" | "arm" | "contact" | "tryouts" | "better";
export type Timing = "now" | "fallwinter" | "spring";

export type Answers = {
  age?: Age;
  skill?: Skill;
  concern?: Concern;
  timing?: Timing;
  far?: boolean;
};

type Option<T extends string> = { value: T; label: string };

export const AGE_OPTIONS: Option<Age>[] = [
  { value: "8-10", label: "Ages 8 to 10" },
  { value: "11-13", label: "Ages 11 to 13" },
  { value: "hs", label: "High school" },
  { value: "college", label: "College" },
];

/** The Finder offers the five lesson skills. The Planner adds the three programs. */
export const FINDER_SKILLS: Option<Skill>[] = [
  { value: "pitching", label: "Pitching" },
  { value: "hitting", label: "Hitting (baseball)" },
  { value: "softball", label: "Hitting (fastpitch softball)" },
  { value: "combo", label: "Pitching and hitting" },
  { value: "catching", label: "Catching" },
];

export const PLANNER_SKILLS: Option<Skill>[] = [
  ...FINDER_SKILLS,
  { value: "armcare", label: "Arm Care Plus" },
  { value: "hittrax", label: "HitTrax games" },
  { value: "video", label: "Video analysis" },
];

export const CONCERN_OPTIONS: Option<Concern>[] = [
  { value: "velo", label: "Wants to throw harder" },
  { value: "control", label: "Control and strikes" },
  { value: "arm", label: "Arm or shoulder hurts when throwing" },
  { value: "contact", label: "Not hitting the ball hard" },
  { value: "tryouts", label: "Getting ready for tryouts" },
  { value: "better", label: "Just wants to get better" },
];

export const TIMING_OPTIONS: Option<Timing>[] = [
  { value: "now", label: "Right away" },
  { value: "fallwinter", label: "This fall or winter (September to February)" },
  { value: "spring", label: "Before spring season" },
];

export const labelOf = <T extends string>(opts: Option<T>[], v?: T) =>
  opts.find((o) => o.value === v)?.label;

export type Suggestion = { id: "armcare" | "bp" | "video"; title: string; text: string; href: string };

export type Step = { label: string; href: string; external: boolean };

export type FinderResult = {
  complete: boolean;
  bookFirst: string;
  bookNote: string;
  also: Suggestion[];
  armNote?: string;
  steps: Step[];
  bring: string[];
  message: string;
};

const BOOK_FIRST: Record<Skill, string> = {
  pitching: "60 minute pitching lesson",
  hitting: "60 minute hitting lesson",
  softball: "60 minute softball hitting lesson",
  combo: "90 minute pitch and hit combo (or the Pitch/Hit Combo Hour)",
  catching: "60 minute catching lesson",
  armcare: "Arm Care Plus, one month at a time",
  hittrax: "A 3v3 or 4v4 HitTrax game",
  video: "Online video analysis, $55 per skill",
};

const LESSON_NOTE =
  "Coach Shawn uses the first lesson to assess your player and explain what he sees. After that you can switch to 30 minutes or keep 60.";

const BOOK_NOTE: Partial<Record<Skill, string>> = {
  armcare: `${business.armCarePlus.season}, ${business.armCarePlus.frequency}, ${business.armCarePlus.groups.toLowerCase()}. Spots are limited, so contact Coach Shawn before September.`,
  hittrax:
    "Small-group games in big league parks on the HitTrax simulator. Parents can play with or against the kids. Think Top Golf.",
  video:
    "He tells you which angles to film, then sends back a 5 to 15 minute recorded breakdown with markup. $100 for hitting and pitching together.",
};

export const ARM_NOTE =
  // DRAFT: confirm wording
  "Tell Coach Shawn about the pain on the New Player Info Form. He looks at what may be contributing during the lesson. If your player is hurt right now, see a doctor first.";

const SUGGESTIONS: Record<Suggestion["id"], Suggestion> = {
  armcare: {
    id: "armcare",
    title: "Arm Care Plus",
    text: "Sept to Feb, 2x a week, groups of 6 to 12. Spots are limited.",
    href: "/arm-care-plus",
  },
  bp: {
    id: "bp",
    title: "BP Days and Nuke Nights",
    text: "Hitting groups, lots of reps. Ages 11 and up. Register ahead, no drop-ins.",
    href: "/hittrax-games",
  },
  video: {
    id: "video",
    title: "Online video analysis ($55)",
    text: "Film the angles he asks for and get a 5 to 15 minute breakdown back.",
    href: "/video-analysis",
  },
};

const FINAL_REMINDER = "No cleats or Crocs. Water. Arrive 15 minutes early.";

function bringList(skill: Skill): string[] {
  const g = business.gear;
  switch (skill) {
    case "pitching":
      return [...g.pitchers];
    case "hitting":
    case "softball":
      return [...g.hitters];
    case "combo":
      return [...g.pitchers, ...g.hitters.filter((x) => !g.pitchers.includes(x as never))];
    case "catching":
      return ["Ask Coach Shawn which catching gear to bring", "Sneakers or turf shoes"];
    case "armcare":
      return ["Loose athletic clothes", "Sneakers or turf shoes"];
    case "hittrax":
      return ["Bat", "Helmet"];
    case "video":
      return ["A phone to film the angles he asks for"];
  }
}

const isLesson = (s?: Skill) =>
  s === "pitching" || s === "hitting" || s === "softball" || s === "combo" || s === "catching";

export function buildMessage(a: Answers, kind: "plan" | "request" = "request"): string {
  const age = labelOf(AGE_OPTIONS, a.age) ?? "not sure yet";
  const skill = labelOf(PLANNER_SKILLS, a.skill) ?? "not sure yet";
  const concern = labelOf(CONCERN_OPTIONS, a.concern);
  const timing = labelOf(TIMING_OPTIONS, a.timing);
  const parts = [
    `Hi Coach Shawn, I'm planning a first lesson.`,
    `Player: ${age}.`,
    `Working on: ${skill}.`,
  ];
  if (concern) parts.push(`Going on: ${concern}.`);
  if (kind === "plan" && timing) parts.push(`When: ${timing}.`);
  if (a.far) parts.push("We're more than an hour away.");
  parts.push("Sent from your website.");
  return parts.join(" ");
}

export function getResult(a: Answers, kind: "plan" | "request" = "plan"): FinderResult {
  const skill = a.skill ?? "pitching";
  const olderThan10 = a.age !== undefined && a.age !== "8-10";
  const pitchingSide = skill === "pitching" || skill === "combo";
  const hittingSide = skill === "hitting" || skill === "combo";

  const also: Suggestion[] = [];
  if (
    skill !== "armcare" &&
    olderThan10 &&
    (pitchingSide || a.concern === "arm" || a.concern === "velo" || a.timing === "fallwinter")
  ) {
    also.push(SUGGESTIONS.armcare);
  }
  if (
    skill !== "hittrax" &&
    olderThan10 &&
    hittingSide &&
    (a.timing === "spring" || a.concern === "tryouts")
  ) {
    also.push(SUGGESTIONS.bp);
  }
  if (skill !== "video" && (a.age === "college" || (a.timing === "now" && a.far))) {
    also.push(SUGGESTIONS.video);
  }

  const steps: Step[] = [
    { label: "Fill out the New Player Info Form", href: business.links.newPlayerForm, external: true },
    skill === "video"
      ? { label: "Text Coach Shawn to set it up", href: business.phone.sms, external: false }
      : { label: "Book it on Swift", href: business.links.swift, external: true },
  ];

  const bring = bringList(skill);
  if (skill !== "video") bring.push(FINAL_REMINDER);

  return {
    complete: Boolean(a.age && a.skill && (kind === "request" || (a.concern && a.timing))),
    bookFirst: BOOK_FIRST[skill],
    bookNote: isLesson(skill) ? LESSON_NOTE : (BOOK_NOTE[skill] ?? ""),
    also,
    armNote: a.concern === "arm" ? ARM_NOTE : undefined,
    steps,
    bring,
    message: buildMessage(a, kind),
  };
}

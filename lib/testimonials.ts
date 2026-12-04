/**
 * Real testimonials, copied from shawnknottbaseball.com/past-customers, the Arm Care Plus page
 * and the home page. Word for word, trimmed only for length ("..." marks a cut).
 * Spacing glitches from the Wix page ("buthe's", "injust") are fixed; no words are changed.
 * Player names appear only where his page shows them. No dates are published, so none are shown.
 */

export type Category = "pitching" | "hitting" | "armcare" | "younger";

export type Testimonial = {
  id: string;
  quote: string;
  /** Short pull quote for rails and cards. */
  short?: string;
  author: string;
  role: string;
  town?: string;
  player?: string;
  /** Team and level lines exactly as his page prints them. */
  levels?: string[];
  categories: Category[];
  source: "testimonials" | "armcare" | "home";
};

export const SOURCE_LINE = "From the SKB testimonials page.";

export const testimonials: Testimonial[] = [
  {
    id: "faulcon",
    quote:
      "Coach Shawn is completely on another level with his instruction... I tell everyone I meet about him!",
    author: "Lenwood Faulcon",
    role: "Dad",
    town: "Waldorf, MD",
    categories: ["pitching", "hitting"],
    source: "home",
  },
  {
    id: "noe",
    quote:
      "The results are tangible and almost immediate with my son Ryan. Highly recommend! Undoubtedly, a good return on investment with my time and money! Ryan saw a 5 mph bump in pitching velocity and a 7 mph bump in hitting exit velocity in just over 2 months of training with Coach Shawn.",
    short:
      "Ryan saw a 5 mph bump in pitching velocity and a 7 mph bump in hitting exit velocity in just over 2 months of training with Coach Shawn.",
    author: "Mike Noe",
    role: "Dad",
    town: "Leonardtown, MD",
    levels: ["Arm Care Plus"],
    categories: ["armcare", "pitching"],
    source: "armcare",
  },
  {
    id: "smith",
    quote:
      "I can't give a stronger recommendation! Coach Shawn provides a personalized coaching experience that doesn't just focus on hitting and pitching, but the training, drills and feedback needed for kids seeking to improve their abilities and compete at the next level. My son Troy has been a student of Coach Shawn for over seven years and there is no doubt that Shawn's coaching has had a direct impact on his on-field success...",
    short:
      "My son Troy has been a student of Coach Shawn for over seven years and there is no doubt that Shawn's coaching has had a direct impact on his on-field success.",
    author: "Barry Smith",
    role: "Dad and Assistant Varsity Coach, Leonardtown High School",
    town: "Hollywood, MD",
    player: "Troy Smith",
    levels: [
      "Prince George's County Community College",
      "Leonardtown HS Varsity",
      "2024 Maryland Class 4A State Champions",
    ],
    categories: ["pitching", "hitting"],
    source: "testimonials",
  },
  {
    id: "collins",
    quote:
      "Coach Shawn isn't the cheapest guy in town, but he's worth every penny! The value is off the charts... His passion and love of the game, he teaches the importance of warmup, challenges our son in a way that isn't condescending and uses technology which is pretty cool... Coach Shawn's baseball barn is AWESOME too!",
    short:
      "Coach Shawn isn't the cheapest guy in town, but he's worth every penny! The value is off the charts.",
    author: "Natalie Collins",
    role: "Mom",
    player: "Silias Collins",
    levels: ["Chesapeake Ghost", "St. Mary's Little League Minors"],
    categories: ["younger", "pitching", "hitting"],
    source: "testimonials",
  },
  {
    id: "allan",
    quote:
      "Our son had a breakthrough year and is a totally different player at the plate now. Best investment we made vs a $400 bat... Coach Shawn is honest and upfront with the kids and parents about what needs work and what it's going to take to get you there. Trust the process. He has a plan.",
    short: "Best investment we made vs a $400 bat.",
    author: "Dustin Allan",
    role: "Dad",
    town: "Leonardtown, MD",
    player: "Finn Allan",
    levels: ["Chesapeake Ghost 11U", "St. Mary's Little League Majors"],
    categories: ["hitting", "younger"],
    source: "testimonials",
  },
  {
    id: "lee",
    quote: "My arm and shoulder have never felt better!",
    author: "Jaxon Lee, Jr.",
    role: "2-way Pitcher & Hitter",
    levels: ["Calvert High School"],
    categories: ["armcare", "pitching"],
    source: "armcare",
  },
  {
    id: "ledig",
    quote:
      "After working with Coach Shawn, I definitely felt stronger and more fluid in my mechanics. He analyzes every movement to professional detail and made it clear and actionable to fix and improve my pitching.",
    short:
      "He analyzes every movement to professional detail and made it clear and actionable.",
    author: "Ethan Ledig",
    role: "Player",
    town: "Leonardtown, MD",
    levels: [
      "University of Maryland, College Park, Club Team",
      "Leonardtown HS",
      "St. Mary's Post 255, American Legion World Series 2021",
    ],
    categories: ["pitching"],
    source: "testimonials",
  },
  {
    id: "raley",
    quote:
      "From not being able to make his middle school team through grades 7 and 8, to making the Leonardtown High School JV team the past two years is all a credit to Shawn Knott. Zach's hitting has improved tremendously... Coach Shawn takes the time to get to know his athletes and is truly concerned about their health during a grueling year of baseball.",
    short:
      "From not being able to make his middle school team through grades 7 and 8, to making the Leonardtown High School JV team the past two years is all a credit to Shawn Knott.",
    author: "Chris Raley",
    role: "Dad",
    town: "Hollywood, MD",
    player: "Zachary Raley",
    levels: ["17U Legion", "Leonardtown High School Varsity"],
    categories: ["hitting"],
    source: "testimonials",
  },
  {
    id: "emory",
    quote:
      "From the very 1st day, Coach Shawn made a big difference in my mechanics and ability to move comfortably down the mound... I've trained with [a national remote pitching program] for over a year and I can honestly say that Coach Shawn's expertise is on par with them. When I came to Coach Shawn, I had control issues and he was quickly able to identify several areas that required adjusting and was able help me feel much more comfortable and confident on the mound.",
    short:
      "When I came to Coach Shawn, I had control issues and he was quickly able to identify several areas that required adjusting.",
    author: "Luke Emory",
    role: "Player",
    town: "Chesapeake Beach, MD",
    levels: ["Fairmont University (D2)"],
    categories: ["pitching"],
    source: "testimonials",
  },
  {
    id: "mullins",
    quote:
      "Coach Shawn does an amazing job working with players of all ages. My son, Carter, his swing was broken and was struggling badly. Coach Shawn quickly assessed his mechanics and in just a couple of months Carter was CRUSHING the ball... He asks questions to ensure player comprehension and teaches them to become their own coach so that they can make in-game adjustments on their own.",
    short:
      "Coach Shawn quickly assessed his mechanics and in just a couple of months Carter was CRUSHING the ball.",
    author: "Ryan Mullins",
    role: "Dad",
    town: "Leonardtown, MD",
    player: "Carter Mullins",
    levels: ["Leonardtown HS JV", "Southern Maryland Aces"],
    categories: ["hitting"],
    source: "testimonials",
  },
  {
    id: "herring",
    quote: "Exceptional coach. Exceptional instruction. Most highly recommended.",
    author: "Patrick Herring",
    role: "Dad",
    town: "Annapolis, MD",
    player: "Ethan Herring",
    levels: ["St. Mary's of Annapolis HS"],
    categories: ["pitching", "hitting"],
    source: "testimonials",
  },
  {
    id: "alexander",
    quote:
      "Coach Shawn meticulously breaks down Ryan's pitching & hitting mechanics and fixes flaws to help him improve. Those flaws have now become Ryan's strengths and are directly a result of his instruction. Coach gives us drills that are repeatable in a small space at home as well...",
    short:
      "Those flaws have now become Ryan's strengths and are directly a result of his instruction.",
    author: "Steve Alexander",
    role: "Dad and coach, Esperanza Middle School baseball team",
    town: "California, MD",
    player: "Ryan Alexander",
    levels: ["Leonardtown HS JV", "ASB National 16U"],
    categories: ["pitching", "hitting"],
    source: "testimonials",
  },
  {
    id: "ryan",
    quote:
      "Kieran just made his high school team!!!! We STRONGLY recommend Coach Shawn to everyone out there!... Even though we've moved from the Southern MD area, the life lessons and mechanics remain with Kieran as he continues to compete.",
    short: "We STRONGLY recommend Coach Shawn to everyone out there!",
    author: "Risa Ryan",
    role: "Mom",
    town: "Sandpoint, ID",
    player: "Kieran Ryan",
    levels: ["Sandpoint HS Varsity"],
    categories: ["pitching", "hitting"],
    source: "testimonials",
  },
  {
    id: "parsons",
    quote:
      "Nobody has ever explained the mechanics of pitching & hitting to my son Benny like this before. For example, how you explained how to throw a slider was technical, yet simple for him to grasp.",
    author: "Chris Parsons",
    role: "Dad and Head Coach, Leonardtown Middle School Baseball Team",
    town: "Leonardtown, MD",
    player: "Benny Parsons",
    levels: ["Leonardtown HS JV", "Southern Maryland Senators 14u"],
    categories: ["pitching", "hitting"],
    source: "testimonials",
  },
  {
    id: "mason",
    quote:
      "His ability to pair skills training, while keeping the attention of the younger player is one of the reasons we continue to keep training with Coach Shawn. We have seen a HUGE improvement in not just Grady's skills, but his motivation and drive for the season to start.",
    short:
      "We have seen a HUGE improvement in not just Grady's skills, but his motivation and drive for the season to start.",
    author: "Tony Mason",
    role: "Dad",
    town: "Hollywood, MD",
    player: "Grady Mason",
    levels: ["Southern Maryland Aces"],
    categories: ["younger", "pitching", "hitting"],
    source: "testimonials",
  },
  {
    id: "ludlow",
    quote:
      'You helped Ryan understand on another level about making pitch adjustments. Ryan really came to understand the "WHY" behind it all... In fact, all of his pitches improved and its evident in his stats.',
    author: "Bart Ludlow",
    role: "Dad",
    town: "California, MD",
    player: "Ryan Ludlow",
    levels: [
      "Chesapeake College",
      "Leonardtown HS",
      "2025 All SMAC Honorable Mention (P)",
      "2024 Maryland Class 4A State Champions",
    ],
    categories: ["pitching"],
    source: "testimonials",
  },
  {
    id: "barrick",
    quote:
      "The Arm Care Plus Program was simply OUTSTANDING! Cam enjoyed it immensely and saw significant gains in his strength, control and confidence. Highly recommend it to all aspiring pitchers out there.",
    author: "Bob & Melissa Barrick",
    role: "Parents",
    town: "Leonardtown, MD",
    categories: ["armcare"],
    source: "armcare",
  },
  {
    id: "reece",
    quote:
      "Gavin had his BEST season ever after doing the program. It was incredibly beneficial for our son's growth as a pitcher (and hitter). Gavin learned a great deal and had a fantastic time even though it was challenging workouts.",
    author: "Alicia Reece",
    role: "Mom",
    town: "California, MD",
    categories: ["armcare"],
    source: "armcare",
  },
];

export const byId = (id: string) => {
  const t = testimonials.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown testimonial ${id}`);
  return t;
};

/** The six on the home rail. */
export const HOME_RAIL = ["smith", "noe", "allan", "collins", "raley", "ledig"];

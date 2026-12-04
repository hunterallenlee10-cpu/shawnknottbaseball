/**
 * Every business fact on the site lives here. Source: BUILD-SPEC.md section 1.
 * Invent nothing. Anything assumed carries a DRAFT comment.
 */

export const business = {
  name: "Shawn Knott Baseball Academy",
  legalName: "Shawn Knott Baseball Academy LLC",
  shortName: "SKB",
  owner: "Coach Shawn Knott",
  ownerName: "Shawn Knott",
  ownerJobTitle: "Pitching and Hitting Coach",
  since: 2017,

  phone: {
    display: "(301) 904-8561",
    e164: "+13019048561",
    tel: "tel:+13019048561",
    sms: "sms:+13019048561",
  },
  email: "shawnknottbaseball@gmail.com",

  links: {
    swift: "https://book.runswiftapp.com/facilities/shawn-knott-baseball-academy-llc",
    newPlayerForm: "https://forms.gle/TjFvBhe2Cn78Ky4e6",
    facebook: "https://facebook.com/shawnknottbaseball",
    instagram: "https://instagram.com/shawnknottbaseballacademyllc",
  },

  location: {
    // DRAFT: ask Shawn whether to publish the street address. His FAQ sends directions after booking.
    locality: "Hollywood",
    region: "MD",
    postalCode: "20636",
    country: "US",
    county: "St. Mary's County",
    area: "Southern Maryland",
    display: "Hollywood, MD 20636",
    facility: "2,400 sq. ft. dedicated training facility",
    facilityShort: "2,400 sq. ft.",
    nickname: "the baseball barn",
    driveFromDC: "About an hour from Washington, DC",
    directionsNote: "Directions come with your booking confirmation.",
  },

  // DRAFT: confirm hours. Swift and Facebook disagree, so the site says "by appointment".
  hours: "Training by appointment, year round",

  // DRAFT: confirm the towns he draws from.
  towns: [
    "Hollywood",
    "Leonardtown",
    "California",
    "Mechanicsville",
    "Lexington Park",
    "Waldorf",
    "St. Mary's County",
    "Calvert County",
    "Charles County",
  ],
  areaServed: ["St. Mary's County", "Calvert County", "Charles County"],

  experience: {
    years: "20+ years of combined coaching and teaching experience",
    yearsShort: "20+ years coaching and teaching",
    athletes: "1,000+ athletes helped",
  },

  certifications: ["Driveline Pitching Certified", "Rapsodo Pitching Certified"],

  credentialLine: "Former Baltimore Orioles minor league pitcher",

  reviews: {
    facebook: "100% recommend, 5 Facebook reviews (Dec 2026)",
    facebookShort: "100% recommend (5 reviews) on Facebook",
  },

  ages: "Ages 8 and up",
  levels: ["Travel ball", "Rec ball", "High school", "College"],

  technology: [
    { name: "TrackMan", line: "Pitch metrics: spin, movement, release." },
    { name: "Edgertronic and Viewpoint", line: "High-speed video from several angles." },
    { name: "HitTrax", line: "Exit velocity, launch angle, distance." },
    { name: "Rapsodo", line: "Pitch and hit tracking, the numbers behind each throw." },
    { name: "Blast Motion", line: "Bat sensor swing data." },
    { name: "Big-screen video review", line: "Slow motion on the wall, so the player sees it too." },
  ],
  bpMachines: ["Hack Attack", "Iron Mike"],

  gear: {
    pitchers: ["Glove", "Cap", "Sneakers or turf shoes"],
    hitters: ["Bat", "Helmet (C-flap strongly encouraged)", "Batting gloves"],
    everyone: ["Water", "Loose athletic clothes, layers for the season"],
    never: ["No cleats, no metal spikes, no molded cleats", "No Crocs or sandals"],
  },

  armCarePlus: {
    year: "5th year",
    season: "September to February",
    frequency: "2x per week",
    groups: "Groups of 6 to 12",
    signup: "Sign up a month at a time",
    note: "Spots are limited. Contact Coach Shawn before September. No refunds for missed classes.",
  },

  videoAnalysis: {
    // DRAFT: confirm the Special Limited Offer is still running.
    single: 55,
    combo: 100,
    singleLabel: "$55 one skill",
    comboLabel: "$100 hitting and pitching",
    length: "5 to 15 minute recorded breakdown",
  },

  pricing: {
    // Lesson prices are not published. The block renders nothing until he supplies them.
    enabled: false,
    lessons: [] as { length: string; from: number }[],
  },

  policies: {
    fee: "Credit card and Venmo carry a 3.75% convenience fee. Cash has none and is due before the lesson.",
    cancel: "Cancellations, no-shows or reschedules inside 24 hours are charged in full.",
    late: "Late arrivals still end at the scheduled time.",
    waiver: "A waiver is signed in Swift.",
    snacks: "Drinks and bars on site, $1 to $3, cash or Venmo.",
    firstPay: "New customers pay online for the first lesson.",
  },

  /** His playing career, from his own Meet Coach Shawn page. */
  career: {
    littleLeague: "St. Mary's County Little League, ages 7 to 18",
    highSchool: "Leonardtown High School, CF and P, 1987 Maryland Class A State Champions",
    hallOfFame: "Leonardtown High School Baseball Hall of Fame, inducted 2017",
    juco: "Charles County Community College (now College of Southern Maryland), All Region Honorable Mention LF, 1989, led the team in home runs",
    maryland: "University of Maryland, College Park, Division 1 (ACC), pitcher and outfielder, 1991 and 1992",
    marylandNote: "In 1992, second all-time in single-season appearances",
    signed: "Signed as a free agent by the Baltimore Orioles, RHP, 1992",
    bluefield: "Bluefield Orioles, Advanced Rookie Ball, 1992 and 1993",
    appalachian: "Member of the 1992 Appalachian League Champions",
    albany: "Albany Polecats (GA), Class A spring training, 1993",
    retired: "Retired due to injury, 1993",
    printers: "Washington DC Printers, MD/VA/DC semi-pro",
  },

  /** His coaching and teaching, from his own pages. */
  coaching: {
    pe: "Physical Education teacher, St. Mary's County Public Schools, 2008 to 2023",
    award: "Simon McNeely Award winner, 2014",
    demoSchool: "Maryland Physical Education Demonstration School designation, Evergreen Elementary",
    eleanorRoosevelt: "Pitching coach, Eleanor Roosevelt High School, 1993",
    westmont: "Baseball Director and head pitching and hitting coach, Camp Westmont (PA), 2016 and 2017",
    babeRuth: "Head coach, 2019 St. Mary's County Babe Ruth 12U All-Stars, Maryland State runner-up",
    aces: "Head coach, Southern Maryland Aces 12U and Aces Baseball Club 13U, 2018 to 2020",
    cba: "CBA 12U Open 2019 Tournament Champions",
    education: [
      "BA Sociology, University of Maryland, 1992",
      "BS Physical Education, University of Maryland, 2008",
      "MA in Education, La Salle University",
    ],
    coursework:
      "Coursework in biomechanics, motor learning, exercise physiology, sports psychology, anatomy, and care and prevention of athletic injuries",
  },

  // DRAFT: get last names, roles and photos.
  coaches: ["Coach Shawn", "Coach Barry", "Coach Logan", "Coach Troy"],
} as const;

export type Business = typeof business;

/** Text message bodies. */
export const smsBody = {
  general: "Hi Coach Shawn, I have a question about lessons for my player.",
};

export function smsHref(body: string) {
  return `${business.phone.sms}?&body=${encodeURIComponent(body)}`;
}

export function mailHref(subject: string, body: string) {
  return `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Keeps "St. Mary's County" on one line when a list of places wraps. */
export const keepTogether = (place: string) => place.replace(/^St\. /, "St.\u00a0");

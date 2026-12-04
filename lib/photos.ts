/**
 * Coach Shawn's own photos, the only images allowed on the site.
 * Alt text describes the scene and never names a player.
 */

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Old scans: show small, framed like prints, never full width. */
  print?: boolean;
  draft?: string;
};

const raw = (file: string) => `/images/raw/${file}`;

export const photos = {
  logo: {
    src: raw("00-logo-shawn-knott-baseball-academy-red-stitch.png"),
    width: 502,
    height: 503,
    alt: "Shawn Knott Baseball Academy badge",
  },
  logoBlack: {
    src: raw("00-logo-2-shawn-knott-baseball-academy-black.png"),
    width: 703,
    height: 702,
    alt: "Shawn Knott Baseball Academy badge",
  },
  signature: {
    src: raw("00-logo-3-coach-shawn-signature-red.png"),
    width: 729,
    height: 329,
    alt: "Coach Shawn Knott's signature",
  },
  barnInterior: {
    // TODO: swap for 01 barn long view. Photo 01 was over the Drive upload limit; 07 stands in.
    src: raw("07-arm-care-lifting-area-wood-walls.jpg"),
    width: 5712,
    height: 4284,
    alt: "Inside the SKB barn: weathered board walls, turf floor and the lifting corner",
  },
  pitcherLegLift: {
    src: raw("02-pitcher-leg-lift-on-barn-mound.jpg"),
    width: 3024,
    height: 4032,
    alt: "A young pitcher at the top of his leg lift on the mound inside the barn",
  },
  teeWork: {
    src: raw("03-coach-shawn-tee-work-red-clay-hittrax-screen.jpg"),
    width: 4032,
    height: 3024,
    alt: "Coach Shawn kneels beside a young hitter at the tee on the red clay batting box",
  },
  videoReview: {
    src: raw("04-video-review-big-screen-slow-motion.jpg"),
    width: 2048,
    height: 1536,
    alt: "Coach Shawn and a pitcher review slow-motion video and pitch metrics on a big screen",
  },
  armCareGroup: {
    src: raw("05-arm-care-plus-group-orioles-flag.jpg"),
    width: 5712,
    height: 4284,
    alt: "An Arm Care Plus group lined up along the barn wall on the turf",
  },
  invertedRows: {
    src: raw("06-arm-care-inverted-rows-red-rack.jpg"),
    width: 5712,
    height: 4284,
    alt: "A young athlete doing inverted rows under the red rack while a coach watches",
  },
  liftingArea: {
    src: raw("07-arm-care-lifting-area-wood-walls.jpg"),
    width: 5712,
    height: 4284,
    alt: "The lifting corner of the barn: benches, plates and a cable machine against wood walls",
  },
  rackRows: {
    src: raw("08-arm-care-rack-rows-group.jpg"),
    width: 5712,
    height: 4284,
    alt: "A group training at the red racks and cable machines",
  },
  lunge: {
    src: raw("09-arm-care-lunge-pattern.jpg"),
    width: 5712,
    height: 4284,
    alt: "A player works a long lunge pattern at the cable machine",
  },
  splitSquat: {
    src: raw("10-arm-care-split-squat-dowel.jpg"),
    width: 4284,
    height: 5712,
    alt: "A young athlete balances on one leg with a dowel during a cable drill",
  },
  pulldown: {
    src: raw("11-arm-care-cable-pulldown.jpg"),
    width: 4284,
    height: 5712,
    alt: "A young athlete does cable pulldowns beside the red rack",
  },
  medBall: {
    src: raw("12-arm-care-med-ball-overhead.jpg"),
    width: 4284,
    height: 5712,
    alt: "A player winds up an overhead med ball throw beside the batting cages",
  },
  rotationDrill: {
    src: raw("13-rotation-drill-maryland-flag-hittrax.jpg"),
    width: 4284,
    height: 5712,
    alt: "A player works a rotational drill by the red clay box, a Maryland flag and the HitTrax screen behind",
  },
  barnExterior: {
    src: raw("14-WHITE-BARN-exterior-TRUST.jpg"),
    width: 960,
    height: 720,
    alt: "The white SKB barn with red trim, seen from the driveway",
  },
  followThrough: {
    src: raw("15-bw-pitching-follow-through-newspaper.jpg"),
    width: 2048,
    height: 1998,
    alt: "Black and white newspaper photo of a pitcher in his follow-through",
    print: true,
    draft: "confirm it is Shawn, and the year",
  },
  oriolesPortrait: {
    src: raw("16-orioles-portrait-young-shawn.jpg"),
    width: 687,
    height: 1014,
    alt: "A young Shawn Knott in an Orioles home jersey and cap",
    print: true,
    draft: "confirm Shawn may use this photo",
  },
  marylandLegLift: {
    src: raw("17-bw-maryland-pitcher-leg-lift.jpg"),
    width: 1231,
    height: 1082,
    alt: "Black and white photo of a Maryland pitcher at his leg lift",
    print: true,
    draft: "confirm",
  },
  printersFielding: {
    src: raw("18-bw-printers-19-fielding.jpg"),
    width: 1064,
    height: 1043,
    alt: "Old sepia photo of a fielder in a number 19 jersey sliding to field a ball",
    print: true,
    draft: "confirm",
  },
  sepiaSwing: {
    src: raw("19-sepia-swing-old-photo.jpg"),
    width: 913,
    height: 587,
    alt: "Old sepia photo of a hitter mid-swing",
    print: true,
    draft: "confirm who",
  },
  littleLeague: {
    src: raw("20-sepia-little-league-pitcher-young.jpg"),
    width: 2448,
    height: 3264,
    alt: "Sepia photo of a small boy in a sun hat holding a glove",
    print: true,
    draft: "confirm it is Shawn",
  },
  littleLeagueAlt: {
    src: raw("21-sepia-little-league-glove-young.jpg"),
    width: 2448,
    height: 3264,
    alt: "Sepia photo of a small boy holding up a ball and a glove",
    print: true,
    draft: "confirm it is Shawn",
  },
  campHitter: {
    src: raw("22-coach-shawn-youth-hitter-westmont.jpg"),
    width: 2040,
    height: 1530,
    alt: "Coach Shawn teaches a young hitter his grip at a summer camp",
  },
  campGroup: {
    src: raw("23-camp-group-bleachers.jpg"),
    width: 960,
    height: 720,
    alt: "A big group of young campers on the bleachers",
  },
  throwingDrill: {
    src: raw("24-youth-throwing-drill-field.jpg"),
    width: 960,
    height: 720,
    alt: "Young players work a throwing drill on the grass while a coach watches",
  },
  youthPitcher: {
    src: raw("25-youth-pitcher-orange-jersey-delivery.jpg"),
    width: 2048,
    height: 1639,
    alt: "A youth pitcher in an orange jersey strides toward the plate during a game",
  },
  outdoorMound: {
    src: raw("26-covered-outdoor-mound-lesson.jpg"),
    width: 1536,
    height: 2048,
    alt: "Coach Shawn guides a young pitcher's arm path on a covered outdoor mound",
    draft: "confirm location",
  },
  markupScreenshot: {
    src: raw("27-video-analysis-markup-screenshot.jpg"),
    width: 828,
    height: 1792,
    alt: "A phone screenshot of a video breakdown: two pitching frames marked up with circles and arrows",
  },
  hittraxScreen: {
    src: raw("28-hittrax-stadium-screen.jpg"),
    width: 1920,
    height: 1080,
    alt: "The HitTrax simulator screen showing a big league ballpark from home plate",
  },
  hittraxGroup: {
    src: raw("29-hittrax-game-night-group.jpg"),
    width: 1170,
    height: 1107,
    alt: "Six teenage hitters lined up on the red clay box in front of the HitTrax screen",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** The home hero. TODO: swap for 01 barn long view once the file is in public/images/raw. */
export const HERO_PHOTO: PhotoKey = "barnInterior";

/**
 * FAQ answers, written only from BUILD-SPEC.md section 1 (his FAQ and booking page).
 * Plain strings so the visible text and any FAQPage markup can match word for word.
 */
import { business } from "./business";

export type FaqItem = { q: string; a: string };

const l = business.location;

export const homeFaqs: FaqItem[] = [
  {
    q: "What happens at the first lesson?",
    a: "It is mostly evaluation. Coach Shawn assesses your player, explains what he sees and the outlook, and gets some reps in. You leave with a plan.",
  },
  {
    q: "How long should the first lesson be?",
    a: "Book 60 minutes for each skill you come in for, so he can assess and get reps. For pitching and hitting together, book the 90 minute pitch and hit combo, or the Pitch/Hit Combo Hour. After that you can switch to 30 minutes or keep 60.",
  },
  {
    q: "What should my player bring and wear?",
    a: "Pitchers bring a glove, cap and sneakers or turf shoes. Hitters bring a bat, a helmet (C-flap strongly encouraged) and batting gloves. Everyone brings water and wears loose athletic clothes in layers, because the barn is warm in summer and cold in winter. No cleats, metal spikes or molded cleats, and no Crocs or sandals.",
  },
  {
    q: "Can I watch?",
    a: "Yes. Parents watch quietly and talk with Coach Shawn before or after the lesson, not during. Siblings stay quiet and off the equipment, and everyone stays 6 feet back from the nets and cages.",
  },
  {
    q: "Where are you?",
    a: `In a ${l.facility.replace(" dedicated training facility", "")} white barn in ${l.display}, ${l.county}. ${l.driveFromDC}. ${l.directionsNote}`,
  },
  {
    q: "What ages do you train?",
    a: "Ages 8 and up: travel ball, rec ball, high school and college players. Baseball pitching, baseball and softball hitting, and catching.",
  },
];

export const trainingFaqs: FaqItem[] = [
  {
    q: "Which program should we start with?",
    a: "Most players start with a private lesson, 60 minutes for each skill, so Coach Shawn can assess and get reps. The First Lesson Finder on the home page tells you exactly which one to book.",
  },
  {
    q: "Do you offer small groups?",
    a: "Yes. Small groups are available on request, and Arm Care Plus, HitTrax games and BP Days and Nuke Nights all run in groups.",
  },
  {
    q: "Where do I see lesson rates?",
    a: "Lesson rates are shown in Swift when you book. Video analysis is the one price on this site: $55 for one skill or $100 for both.",
  },
];

export const pitchingFaqs: FaqItem[] = [
  {
    q: "What age can my child start pitching lessons?",
    a: "Coach Shawn trains ballplayers 8 and up, from rec and travel ball through high school and college.",
  },
  {
    // DRAFT: confirm wording
    q: "My pitcher's arm hurts. Can you help?",
    a: "Tell Coach Shawn about the pain on the New Player Info Form. He looks at what may be contributing during the lesson. If your player is hurt right now, see a doctor first.",
  },
  {
    q: "Do you use technology in pitching lessons?",
    a: "Yes. TrackMan gives pitch metrics and several camera angles of the delivery, and he uses it to teach pitch shaping. Slow-motion video goes up on the big screen so the pitcher sees it too.",
  },
];

export const hittingFaqs: FaqItem[] = [
  {
    q: "Do you teach fastpitch softball?",
    a: "Yes. Hitting lessons cover baseball and fastpitch softball, and catching lessons cover both too.",
  },
  {
    q: "What should my hitter bring?",
    a: "A bat, a helmet (C-flap strongly encouraged) and batting gloves, plus water. No cleats and no Crocs.",
  },
  {
    q: "How long is a hitting lesson?",
    a: "Lessons are 30 or 60 minutes. Book 60 minutes for the first one so Coach Shawn can assess and get reps.",
  },
];

export const armCareFaqs: FaqItem[] = [
  {
    q: "Who is Arm Care Plus for?",
    a: "Baseball and softball players: pitchers, catchers and hitters, though every position can benefit. It is a perfect introductory program for the player who needs to learn how to work out.",
  },
  {
    q: "When does it run?",
    a: "Month to month, September to February, 2x per week in groups of 6 to 12. You sign up a month at a time.",
  },
  {
    q: "What if we miss a class?",
    a: "There are no refunds for missed classes. Spots are limited, so contact Coach Shawn before September.",
  },
];

export const hittraxFaqs: FaqItem[] = [
  {
    q: "What is a HitTrax game?",
    a: "A 3v3 or 4v4 game in a big league park on the HitTrax simulator. Parents can play with or against the kids. Think Top Golf.",
  },
  {
    q: "Who can come to BP Days and Nuke Nights?",
    a: "Players 11 and up. Register ahead of time: space is limited and there are no drop-ins.",
  },
  {
    q: "What do we bring?",
    a: "A bat and a helmet.",
  },
];

export const videoFaqs: FaqItem[] = [
  {
    q: "How does online video analysis work?",
    a: "Coach Shawn tells you which angles to film. You send the video, and he sends back a 5 to 15 minute breakdown, talking you through it with highlighting and markup tools.",
  },
  {
    // DRAFT: confirm the Special Limited Offer is still running
    q: "How much does it cost?",
    a: "$55 for one skill, hitting or pitching, or $100 for both.",
  },
  {
    q: "Can we do it in person?",
    a: "Yes. In-person analysis is available at a different price for one or two skills, with limited availability.",
  },
];

export const coachFaqs: FaqItem[] = [
  {
    q: "Did Coach Shawn play professionally?",
    a: "Yes. He signed with the Baltimore Orioles as a free agent in 1992 and pitched for the Bluefield Orioles in Advanced Rookie Ball in 1992 and 1993, before an injury ended his career in 1993. That is the Orioles minor league system, not the major leagues.",
  },
  {
    q: "What certifications does he hold?",
    a: "He is Driveline Pitching Certified and Rapsodo Pitching Certified, with degrees in Sociology and Physical Education from the University of Maryland and an MA in Education from La Salle University.",
  },
  {
    q: "Who else coaches at SKB?",
    a: "Coach Barry, Coach Logan and Coach Troy are listed on the Swift booking page alongside Coach Shawn.",
  },
];

export const barnFaqs: FaqItem[] = [
  {
    q: "Is the barn heated and cooled?",
    a: "Dress in layers. The barn is warm in summer and cold in winter, so loose athletic clothes in layers work best.",
  },
  {
    q: "Where exactly is it?",
    a: `${l.display}, ${l.county}. ${l.driveFromDC}. ${l.directionsNote}`,
  },
  {
    q: "Can parents and siblings come in?",
    a: "Yes. Parents watch quietly and talk with the coach before or after the lesson. Siblings stay quiet and off the equipment, and everyone stays 6 feet back from the nets and cages.",
  },
];

export const resultsFaqs: FaqItem[] = [
  {
    q: "Are these real reviews?",
    a: "Yes. Every one is copied word for word from the testimonials on Coach Shawn's own site, trimmed only for length, with the names, towns and teams as he published them.",
  },
  {
    q: "Where else can I read reviews?",
    a: "On Facebook, where SKB shows 100% recommend (5 reviews).",
  },
  {
    q: "How fast will my player improve?",
    a: "Every athlete is different. Coach Shawn uses the first lesson to assess your player and explain what he sees and the outlook, so you know what it will take.",
  },
];

export const firstLessonFaqs: FaqItem[] = [
  {
    q: "Do I have to fill out the form before the first lesson?",
    a: "Yes. Every new player fills out the New Player Info Form first, then books on Swift.",
  },
  {
    q: "How do I pay for the first lesson?",
    a: `New customers pay online for the first lesson. ${business.policies.fee}`,
  },
  {
    q: "What if we have to cancel?",
    a: `${business.policies.cancel} ${business.policies.late}`,
  },
];

export const contactFaqs: FaqItem[] = [
  {
    q: "What is the fastest way to reach Coach Shawn?",
    a: `Call or text ${business.phone.display}, or email ${business.email}.`,
  },
  {
    q: "What are your hours?",
    a: "Training is by appointment, year round. Open times show in Swift when you book.",
  },
  {
    q: "Why is there no street address?",
    a: `Directions come with your booking confirmation. The barn is in ${l.display}, ${l.county}, about an hour from Washington, DC.`,
  },
];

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

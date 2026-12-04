/**
 * Answers shared between the Finder and the Planner on the same page view,
 * so the planner never asks for something the Finder already knows.
 */
import type { Answers } from "./finder";

let shared: Answers = {};

export const planStore = {
  get: () => shared,
  set: (a: Answers) => {
    shared = { ...shared, ...a };
  },
};

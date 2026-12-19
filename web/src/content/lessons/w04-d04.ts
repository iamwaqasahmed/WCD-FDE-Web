import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w04-d04",
  module: 4,
  lesson: 4,
  title: "The drill",
  summary: "Site-a dies. Traffic moves to site-b, the breaker opens, and rent versus buy is drafted.",
  checks: [{ which: "slo", release: "rel-w4d4" }],
  predict: "Site-a is going to die. Write what you expect a patient to still be able to do.",
  knowledge: {
    questions: [
      "What still works when the model is down, and what does a booking offer fall back to?",
      "Why does renting win the deadline?",
    ],
  },
  hints: hints("The check does not print a budget, a hash, or a price. Read how the sites and the outage replacement work before you paste."),
};

export default lesson;

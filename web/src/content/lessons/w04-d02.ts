import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w04-d02",
  module: 4,
  lesson: 2,
  title: "The incident",
  summary: "Reconstruct the incident. Cached clinic hours drop when the circular changes.",
  checks: [
    { which: "incident", release: "rel-w4d2" },
    { which: "cache", release: "rel-w4d2" },
  ],
  predict: "Clinic hours in the cache are wrong. Write what you think has to happen to a cached answer when the source document changes.",
  knowledge: {
    questions: [
      "Name the three drifts in this incident.",
      "What invalidates a cached answer?",
    ],
  },
  hints: hints("The check does not print a log id. Reconstruct the incident from the board chapter, then read how the hours replacement works."),
};

export default lesson;

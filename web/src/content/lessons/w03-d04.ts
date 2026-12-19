import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w03-d04",
  module: 3,
  lesson: 4,
  title: "Measure",
  summary: "A draft benchmark that names the planted failures. The second measured run waits.",
  checks: [
    { which: "eval", release: "rel-w3d4" },
    { which: "judge", release: "rel-w3d4" },
  ],
  predict: "A benchmark is about to name planted failures. Write what a fluent wrong answer can still do to a judge.",
  knowledge: {
    questions: [
      "What is a retrieval failure, in this lesson?",
      "Why does a judge need calibration?",
    ],
  },
  hints: hints("The check does not print the judge item. A fluent wrong citation can still be marked correct. Reopen the harness and the gate."),
};

export default lesson;

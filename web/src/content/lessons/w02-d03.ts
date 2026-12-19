import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w02-d03",
  module: 2,
  lesson: 3,
  title: "The receipt",
  summary: "The receipt follows the case clock. Two usability tasks get finished.",
  checks: [
    { which: "tests", release: "rel-w2d3" },
    { which: "ux", release: "rel-w2d3" },
  ],
  predict: "A test can sleep, or it can wait on a receipt. Write which one you think this lesson wants, and why.",
  knowledge: {
    questions: [
      "How is a fixed sleep different from waiting on the receipt?",
      "What does the journey assert: the mock state, or the model's sentence?",
    ],
  },
  hints: hints("The two checks grade different files. A failure on the first does not stop you from reading the second. The check does not print the interval."),
};

export default lesson;

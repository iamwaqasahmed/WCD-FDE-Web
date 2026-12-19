import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w03-d01",
  module: 3,
  lesson: 1,
  title: "Honest data",
  summary: "One person, not one row. Labels that follow the current guideline, and a synthetic sample.",
  checks: [
    { which: "identity", release: "rel-w3d1" },
    { which: "labels", release: "rel-w3d1" },
    { which: "synthetic", release: "rel-w3d1" },
  ],
  predict: "Two rows can share an identifier. Write why a row count might not be a count of people.",
  knowledge: {
    questions: [
      "Why is a row count not a patient count?",
      "What does a fidelity card compare a synthetic sample with?",
    ],
  },
  hints: hints("A miss does not print a rate, a national id, or the watermark. Read how the replacement works on the clusters and the sample before you paste again."),
};

export default lesson;

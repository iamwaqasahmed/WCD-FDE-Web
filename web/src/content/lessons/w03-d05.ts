import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w03-d05",
  module: 3,
  lesson: 5,
  title: "One fix",
  summary: "Remeasure one retrieval fix, and write requirements a later team could start from.",
  checks: [
    { which: "eval", release: "rel-w3d5" },
    { which: "rcp", release: "rel-w3d5" },
    { which: "readout", release: "rel-w3d5" },
    { which: "individual", release: "rel-w3d5" },
  ],
  predict: "You will remeasure one change. Write what better has to mean before you would call the fix done.",
  knowledge: {
    questions: [
      "What does the second run change about the citation?",
      "Why is triage out of scope?",
    ],
  },
  hints: hints("The check does not print a gold label or an F1. One remeasured improvement is the bar. Leave the solution closed."),
  steering: {
    after: "03-the-brief.md",
    module: "alwaha.demo.brief",
    blurb: "Two public lines from the brief. This page does not add a non-goal or a price.",
  },
};

export default lesson;

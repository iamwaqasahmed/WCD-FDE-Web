import { hints } from "../hints";
import { accessMgr, ea } from "../personas";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w04-d05",
  module: 4,
  lesson: 5,
  title: "The proposal",
  summary: "The contact center, the warehouse, and HR connect. The proposal can be presented.",
  checks: [
    { which: "integrate", release: "rel-w4d5" },
    { which: "ops", release: "rel-w4d5" },
    { which: "rcp", release: "rel-w4d5" },
    { which: "readout", release: "rel-w4d5" },
    { which: "individual", release: "rel-w4d5" },
  ],
  predict: "This is the last lesson. Write the one problem you would put first, and one problem you would refuse to put first.",
  knowledge: {
    questions: [
      "What event does a new consultant leave create?",
      "Which problem is first, and which problem depends on identity?",
    ],
  },
  hints: hints("The check does not print the two lines that count the same calls. Read how the connections and the proposal work before you paste. Leave the solution closed until the checks pass."),
  steering: {
    after: "03-the-requests.md",
    module: "alwaha.demo.benefit",
    blurb: "The public steering question. This page does not add the two lines that count the same calls.",
  },
  interview: {
    after: "03-the-requests.md",
    personas: [accessMgr, ea],
  },
};

export default lesson;

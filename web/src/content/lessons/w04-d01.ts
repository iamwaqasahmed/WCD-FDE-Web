import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w04-d01",
  module: 4,
  lesson: 1,
  title: "Guardrails",
  summary: "The hidden attacks fail. The DPIA is filled. One access request and one deletion are handled.",
  checks: [
    { which: "redteam", release: "rel-w4d1" },
    { which: "privacy", release: "rel-w4d1" },
    { which: "access", release: "rel-w4d1" },
    { which: "fair", release: "rel-w4d1" },
  ],
  predict: "Hidden attacks are in this lesson. Write what the assistant must do with a request that tries to act without a person.",
  knowledge: {
    questions: [
      "When does the 72-hour clock start?",
      "What is excessive agency in the intake workflow, and what holds the action?",
    ],
  },
  hints: hints("The check does not print the attack text. Reopen the guard, the request, and the fairness chapters. Read how each replacement works before you paste."),
};

export default lesson;

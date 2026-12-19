import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w01-d03",
  module: 1,
  lesson: 3,
  title: "Intake",
  summary: "Intake from a submitted referral to a held approval. The workflow does not book.",
  checks: [{ which: "events" }],
  predict: "Intake starts at a referral. Write what you think the worker must not do on this lesson.",
  knowledge: {
    questions: [
      "Name the event that starts the SLA clock.",
      "Say what a second delivery of the same event id should do.",
    ],
  },
  hints: hints("A failed scenario names the case. It does not print the due date or the clause. Read how the replacement works before you paste the worker again."),
  prepare: [
    { label: "Create the work folder", args: [] },
    { label: "Copy the intake note", args: ["note"] },
  ],
};

export default lesson;

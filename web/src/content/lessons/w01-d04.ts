import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w01-d04",
  module: 1,
  lesson: 4,
  title: "The agent",
  summary: "A patient can ask for status and book. A return waits for a person.",
  checks: [{ which: "agent" }, { which: "trajectory" }],
  predict: "A patient can ask for status and for a booking. Write what you think has to happen before a slot is actually booked.",
  knowledge: {
    questions: [
      "Say when a second agent is worth its tokens.",
      "Say what must be true before a slot is booked.",
    ],
  },
  hints: hints("A failed scenario names the case. It does not print the count, the slot, or the clause. The checks run the agent again. A trace you typed by hand is not the trace they grade."),
  prepare: [
    { label: "Create the work folder", args: [] },
    { label: "Copy the agent note", args: ["note"] },
  ],
};

export default lesson;

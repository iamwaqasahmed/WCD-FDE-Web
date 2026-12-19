import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w02-d02",
  module: 2,
  lesson: 2,
  title: "Feeds",
  summary: "Intake from the webhook, a cancellation feed, and a mart clock the team already distrusts.",
  checks: [{ which: "journey", release: "rel-w2d2" }],
  predict: "Intake and cancellation will move through cluster systems. Write what a second delivery of the same event should do.",
  knowledge: {
    questions: [
      "Who owns referral.submitted?",
      "What should a replay of the same event do to a booking?",
    ],
  },
  hints: hints("Reopen the worker chapter and read how the replacement works before you paste. The check does not name the dropped field."),
};

export default lesson;

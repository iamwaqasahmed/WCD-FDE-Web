import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w02-d01",
  module: 2,
  lesson: 1,
  title: "Sign in",
  summary: "A signed-in patient and a signed-in coordinator can open the assistant. Booking waits.",
  checks: [
    { which: "auth", release: "rel-w2d1" },
    { which: "journey", release: "rel-w2d1" },
  ],
  predict: "Two people can open the assistant. Write what you think still has to wait.",
  knowledge: {
    questions: [
      "What level of assurance do booking and cancellation require?",
      "Where does the session row live?",
    ],
  },
  hints: hints("The first check can pass while the second still fails. Read how sign-in is supposed to work before you paste again."),
};

export default lesson;

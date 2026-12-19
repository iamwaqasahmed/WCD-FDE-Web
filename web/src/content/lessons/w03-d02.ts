import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w03-d02",
  module: 3,
  lesson: 2,
  title: "The adapter",
  summary: "A registered adapter inside the quota. Hours stay on retrieval. The cloud fine-tune is closed.",
  checks: [
    { which: "model", release: "rel-w3d2" },
    { which: "lora", release: "rel-w3d2" },
  ],
  predict: "An adapter is about to be registered. Write what you think must stay closed.",
  knowledge: {
    questions: [
      "Where do hours questions for the information problem stay?",
      "Which register row is the legal adapter on?",
    ],
  },
  hints: hints("The check does not print the quota. Read how the baseline and the adapter work before you paste. The external fine-tune stays closed."),
};

export default lesson;

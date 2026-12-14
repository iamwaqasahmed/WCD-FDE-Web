import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w02-d04",
  module: 2,
  lesson: 4,
  title: "Deploy",
  summary: "A private-cloud URL with a health probe and a named model hash.",
  checks: [{ which: "deploy", release: "rel-w2d4" }],
  predict: "The assistant needs a URL. Write which zone you think that URL belongs in.",
  knowledge: {
    questions: [
      "Which zone is the URL in?",
      "What does a rollback change on the model?",
    ],
  },
  hints: hints("The check does not print the hash or a national id. Reopen the image, the probe, and the endpoint chapters and read how each replacement works."),
};

export default lesson;

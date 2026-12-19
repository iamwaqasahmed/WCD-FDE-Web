import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w04-d03",
  module: 4,
  lesson: 3,
  title: "The surge",
  summary: "Chat holds its latency while a batch runs, at today's external price.",
  checks: [
    { which: "slo", release: "rel-w4d3" },
    { which: "surge", release: "rel-w4d3" },
  ],
  predict: "A batch and the chat will run together. Write what you expect the chat to keep, and what the batch must not use.",
  knowledge: {
    questions: [
      "Why does reactive scaling miss the first minutes?",
      "What did the price change punish?",
    ],
  },
  hints: hints("The check does not print a price or the backlog count. Read how the server and the surge replacement work before you paste."),
};

export default lesson;

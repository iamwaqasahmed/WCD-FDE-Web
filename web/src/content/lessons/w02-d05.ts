import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w02-d05",
  module: 2,
  lesson: 5,
  title: "The Ain change",
  summary: "A booking at Ain stays queued for the nightly file. A live slot is not promised.",
  checks: [
    { which: "deploy", release: "rel-w2d5" },
    { which: "journey", release: "rel-w2d5" },
    { which: "readout", release: "rel-w2d5" },
    { which: "individual", release: "rel-w2d5" },
  ],
  predict: "A booking is requested at Ain. Write what you think the assistant is allowed to promise today.",
  knowledge: {
    questions: [
      "Why can Ain not confirm a slot today, and what happens to the booking?",
      "What does Stage 2 add beyond request rate, error rate, and model latency?",
    ],
  },
  hints: hints("The change-request card does not include the nightly-file sentence. Ask before you write it. The check will not print that sentence for you."),
  steering: {
    after: "03-the-change.md",
    module: "alwaha.demo.ain",
    blurb: "This is the public change-request card and its questions. The nightly-file sentence stays off this page.",
  },
};

export default lesson;

import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w01-d02",
  module: 1,
  lesson: 2,
  title: "The approach",
  summary: "Measure the leaders' numbers, run four baselines, and give every problem a family.",
  checks: [{ which: "approach" }, { which: "brief" }],
  predict: "You are about to sort problems into families. Write which kind of problem you expect a model to make worse.",
  knowledge: {
    questions: [
      "Name a problem where retrieval fits better than fine-tuning. Name the problem id.",
      "Name one problem where a model is the wrong tool. Name the problem id.",
    ],
  },
  hints: hints("The check names the problem id and the kind of miss. It does not name the family that would fit. Reopen the memo chapter."),
  prepare: [
    { label: "Create the work folder", args: [] },
    { label: "Copy the blank memos", args: ["memo"] },
  ],
};

export default lesson;

import { hints } from "../hints";
import { cdo } from "../personas";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w01-d05",
  module: 1,
  lesson: 5,
  title: "Score the proof",
  summary: "Score the scenario set, publish the diagram and the design, and answer steering.",
  checks: [
    { which: "agent", release: "rel-w1d5" },
    { which: "trajectory", release: "rel-w1d5" },
    { which: "design" },
    { which: "readout" },
    { which: "individual" },
  ],
  predict: "You are about to defend the proof to steering. Write the one thing this proof should refuse to build.",
  knowledge: {
    questions: [
      "Name one failure the scenario set exposed, and what the agent did.",
      "Name the stage gate that is still open.",
    ],
  },
  hints: hints("Where a check fails without naming the missing fact, go back to the chapter that has the inputs. The deadline check does not print the number of weeks."),
  prepare: [
    { label: "Create the work folder", args: [] },
    { label: "Copy the readout pages", args: ["pages"] },
  ],
  steering: {
    after: "08-the-readout.md",
    module: "alwaha.demo.readout",
    blurb: "This is the public opening and the five questions. The page does not add the hidden answer.",
  },
  interview: {
    after: "08-the-readout.md",
    personas: [cdo],
  },
};

export default lesson;

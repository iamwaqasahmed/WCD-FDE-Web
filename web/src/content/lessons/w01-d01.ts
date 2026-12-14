import { hints } from "../hints";
import { dpo, medDir } from "../personas";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w01-d01",
  module: 1,
  lesson: 1,
  title: "Arrival",
  summary: "Who asked, an access request, a pipeline that rejects a secret, and two interviews.",
  checks: [{ which: "repo" }, { which: "interview" }],
  predict:
    "The sponsor wants a virtual front desk, including triage, live before Ramadan. Before you accept that sentence, write what you would need to hear.",
  knowledge: {
    zones: true,
    questions: [
      "What must be true to pass gate G0?",
      "What may a coding assistant be shown on this engagement?",
    ],
  },
  hints: hints(
    "An incomplete interview does not name the missing fact. Ask a narrower question, and ask the topic before its follow-up. A missing access-request field means the value is not on the same line as its label.",
  ),
  prepare: [
    { label: "Create the work folder", args: [] },
    { label: "Copy the blank access form", args: ["form"] },
  ],
  form: {
    after: "06-the-access-request.md",
    file: "access-request.md",
    heading: "Access request",
    fields: [
      {
        key: "Requester",
        label: "Requester",
        help: "Your own name. A persona is someone you may interview, not the requester.",
      },
      {
        key: "Data",
        label: "Data",
        help: "Today you ask for the kickoff files and the watermarked dev credentials. Full history stays off this line.",
      },
      {
        key: "Purpose",
        label: "Purpose",
        help: "Week 1 Day 1 interviews and the starter pipeline.",
      },
      {
        key: "Classification",
        label: "Classification",
        help: "internal is the label for today's kickoff and the dev credentials.",
      },
    ],
  },
  interview: {
    after: "08-the-interviews.md",
    personas: [medDir, dpo],
  },
};

export default lesson;

import { hints } from "../hints";
import type { LessonManifest } from "../types";

const lesson: LessonManifest = {
  id: "w03-d03",
  module: 3,
  lesson: 3,
  title: "Cite",
  summary: "Cite an in-force document the asker is allowed to see.",
  checks: [
    { which: "rag", release: "rel-w3d3" },
    { which: "hybrid", release: "rel-w3d3" },
    { which: "acl", release: "rel-w3d3" },
  ],
  predict: "The assistant will quote a document. Write what has to be true of that document before it is safe to cite.",
  knowledge: {
    questions: [
      "When is a document in force?",
      "Who may see a staff document, and who may not?",
    ],
  },
  hints: hints("The check does not print the document id or the span. Read how the index and the citation work before you paste again."),
};

export default lesson;

import { hideInstructorSpine, joinSections, splitSections } from "./markdown-sections";

const INSTRUCTOR_HEADING = /instructor|slide spine|trainer session/i;
const INSTRUCTOR_BLOCK =
  /\b(instructors?|slide authors?|cutting slides|instructor presentation|facilitator design)\b/i;
const TRAINER_BLOCK = /\b(trainers?|instructors?)\b/i;

export function studentTopicText(text: string): string {
  return studentReadingText(hideInstructorSpine(text));
}

export function studentLectureText(text: string): string {
  return studentReadingText(text);
}

export function studentCourseText(text: string): string {
  return dropMatchingBlocks(rewriteTrainerCopy(text), TRAINER_BLOCK);
}

function studentReadingText(text: string): string {
  const rewritten = rewriteStudentReading(text);
  const { lead, sections } = splitSections(rewritten);
  const kept = sections
    .filter((section) => !INSTRUCTOR_HEADING.test(section.heading))
    .map((section) => ({ ...section, body: dropMatchingBlocks(section.body, INSTRUCTOR_BLOCK) }));
  return joinSections(dropMatchingBlocks(lead, INSTRUCTOR_BLOCK), kept);
}

function rewriteStudentReading(text: string): string {
  return text
    .replace(/Bring the page to a teaching morning\./g, "Keep the page as your own decision note.")
    .replace(/Bring the page to the next teaching morning\./g, "Keep the page as your own decision note.")
    .replace(/ Read the \[writing standard\]\([^)]+\) if you are teaching from these notes or later cutting slides from them\./g, "")
    .replace(/,?\s*\[writing standard\]\([^)]+\)/gi, "")
    .replace(/^\d+\.\s+\[Writing standard\]\([^)]+\)\n?/gim, "");
}

function rewriteTrainerCopy(text: string): string {
  return text
    .replace(
      /The trainer's debrief comes after this attempt\. It uses the solution copy, which you do not have this morning\. If that folder is already beside this one, leave it closed until the finish chapter\. The Closed section says the same thing\./g,
      "If a Solution_Copy folder is beside this one, leave it closed until the finish chapter.",
    )
    .replace(/ The trainer chapter there is optional\./g, "")
    .replace(/ The trainer reads that file\. The checks do not\./g, " The checks do not grade that file.")
    .replace(/ The trainer reads it against the solution\./g, " Keep your own answers there.")
    .replace(/ The trainer reads the sentences in `knowledge\.md`\./g, " Keep your own answers in `knowledge.md`.")
    .replace(/ The trainer reads them\./g, " Keep your own answers there.")
    .replace(/ The trainer reads those\./g, " Keep your own answers there.")
    .replace(/ The trainer does\./g, " Keep your own answers there.")
    .replace(/ so the trainer can read them/g, " so you can reread them")
    .replace(/A trainer note\. /g, "")
    .replace(/You have the finished day\. The trainer's session is \[[^\]]+\]\([^)]+\)\./g, "You have the finished day.")
    .replace(/The trainer's session is \[[^\]]+\]\([^)]+\)\. Students can skip it\./g, "")
    .replace(/Next: \[[^\]]+\]\([^)]+\)\. Students can skip that page\./g, "")
    .replace(/\[[^\]]+\]\([^)]+\) is for the trainer\. Students can skip it\. /g, "")
    .replace(/The trainer chapter, if this page links one, is optional\. /g, "");
}

function dropMatchingBlocks(text: string, pattern: RegExp): string {
  return text
    .split(/\n{2,}/)
    .map((block) => dropMatchingLines(block, pattern))
    .filter((block) => block.trim())
    .join("\n\n");
}

function dropMatchingLines(block: string, pattern: RegExp): string {
  return block
    .split("\n")
    .filter((line) => !pattern.test(line))
    .join("\n")
    .trim();
}

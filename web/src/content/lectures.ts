type LectureKind = "front" | "day" | "back";

export type LecturePage = {
  slug: string;
  file: string;
  title: string;
  line: string;
  kind: LectureKind;
  week?: number;
  day?: number;
  lessonId?: string;
};

const front: LecturePage[] = [
  { slug: "preface", file: "00-preface.md", title: "Preface", line: "Why the role exists, and what this book trains.", kind: "front" },
  { slug: "how-to-use", file: "00-how-to-use.md", title: "How to use this book", line: "The daily rhythm, for the student and the instructor.", kind: "front" },
  { slug: "competency-model", file: "00-competency-model.md", title: "Competency model", line: "The eight competencies the four weeks load.", kind: "front" },
  { slug: "engagement-lifecycle", file: "00-engagement-lifecycle.md", title: "Engagement lifecycle", line: "Arrive, measure, prove, connect, evaluate, harden, and hand over.", kind: "front" },
  { slug: "writing-standard", file: "00-writing-standard.md", title: "Writing standard", line: "The contract every lecture chapter keeps.", kind: "front" },
];

const days: LecturePage[] = [
  day(1, 1, "Arrive, hear the ask, and earn access"),
  day(1, 2, "Measure the problems and choose the smallest approach"),
  day(1, 3, "Intake that stops for a person"),
  day(1, 4, "A patient-facing path with tools and a human wait"),
  day(1, 5, "Midpoint review: score the proof, draw the human step, ask for a decision"),
  day(2, 1, "Sign-in, a new records spec, and a sprint that lets booking wait"),
  day(2, 2, "Feeds, clocks, and the systems that own the fact"),
  day(2, 3, "Clocks, fixtures, and tests that can fail"),
  day(2, 4, "Deploy a named, probed, hashed service"),
  day(2, 5, "Sequence a change the interface can actually keep"),
  day(3, 1, "One person is not one row"),
  day(3, 2, "Adapt form, retrieve facts, keep the ruling"),
  day(3, 3, "Cite the document in force"),
  day(3, 4, "Measure the failures the average hides"),
  day(3, 5, "Change one thing, then write the brief"),
  day(4, 1, "Guard the tools, delete every store, and start the clock from the notice"),
  day(4, 2, "Reconstruct the incident, then drop the stale hours"),
  day(4, 3, "Hold the live desk while the campaign backlog runs"),
  day(4, 4, "Survive a site failure, a partner timeout, and a real date"),
  day(4, 5, "Connect the remaining systems, then propose what the client can run"),
];

const back: LecturePage[] = [
  { slug: "glossary", file: "glossary.md", title: "Glossary", line: "Course words and the professional terms the chapters introduce.", kind: "back" },
  { slug: "artifacts", file: "artifacts.md", title: "Artifact catalog", line: "The professional bar for the written pieces each day produces.", kind: "back" },
  { slug: "frameworks", file: "frameworks.md", title: "Frameworks", line: "The decision frames the chapters teach once and reuse.", kind: "back" },
  { slug: "sources", file: "sources.md", title: "Sources", line: "Public sources the chapters draw from. Summaries only.", kind: "back" },
];

export const lectureHome = {
  file: "README.md",
  title: "FDE Lecture Notes",
  line: "The textbook you read beside the Al-Waha rehearsal.",
} as const;

export const lecturePages: LecturePage[] = [...front, ...days, ...back];

export function findLecture(slug: string): LecturePage | undefined {
  return lecturePages.find((page) => page.slug === slug);
}

export function lectureByFile(file: string): LecturePage | undefined {
  const clean = file.replace(/\\/g, "/");
  if (clean === lectureHome.file) return undefined;
  return lecturePages.find((page) => page.file === clean);
}

export function lecturePath(slug: string): string {
  return `/lectures/${slug}`;
}

function day(week: number, lesson: number, title: string): LecturePage {
  const pad = (value: number) => String(value).padStart(2, "0");
  const lessonId = `w${pad(week)}-d${pad(lesson)}`;
  return {
    slug: lessonId,
    file: `Week ${pad(week)}/Day ${pad(lesson)}.md`,
    title: `Week ${week} Day ${pad(lesson)}`,
    line: title,
    kind: "day",
    week,
    day: lesson,
    lessonId,
  };
}

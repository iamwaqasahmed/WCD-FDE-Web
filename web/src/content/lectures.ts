type LectureKind = "front" | "day" | "expert" | "back" | "plan";

export type LecturePage = {
  slug: string;
  file: string;
  title: string;
  line: string;
  kind: LectureKind;
  week?: number;
  day?: number;
  lessonId?: string;
  instructorOnly?: boolean;
};

const front: LecturePage[] = [
  { slug: "preface", file: "00-preface.md", title: "Preface", line: "Why the role exists, and what this book trains.", kind: "front" },
  { slug: "how-to-use", file: "00-how-to-use.md", title: "How to use this book", line: "The daily rhythm for a self-paced reader.", kind: "front" },
  { slug: "competency-model", file: "00-competency-model.md", title: "Competency model", line: "The eight competencies the four weeks load.", kind: "front" },
  { slug: "engagement-lifecycle", file: "00-engagement-lifecycle.md", title: "Engagement lifecycle", line: "Arrive, measure, prove, connect, evaluate, harden, and hand over.", kind: "front" },
  {
    slug: "writing-standard",
    file: "00-writing-standard.md",
    title: "Writing standard",
    line: "The contract every lecture chapter keeps.",
    kind: "front",
    instructorOnly: true,
  },
];

const days: LecturePage[] = [
  ...dayPair(1, 1, "Arrive, hear the ask, and earn access"),
  ...dayPair(1, 2, "Measure the problems and choose the smallest approach"),
  ...dayPair(1, 3, "Intake that stops for a person"),
  ...dayPair(1, 4, "A patient-facing path with tools and a human wait"),
  ...dayPair(1, 5, "Midpoint review: score the proof, draw the human step, ask for a decision"),
  ...dayPair(2, 1, "Sign-in, a new records spec, and a sprint that lets booking wait"),
  ...dayPair(2, 2, "Feeds, clocks, and the systems that own the fact"),
  ...dayPair(2, 3, "Clocks, fixtures, and tests that can fail"),
  ...dayPair(2, 4, "Deploy a named, probed, hashed service"),
  ...dayPair(2, 5, "Sequence a change the interface can actually keep"),
  ...dayPair(3, 1, "One person is not one row"),
  ...dayPair(3, 2, "Adapt form, retrieve facts, keep the ruling"),
  ...dayPair(3, 3, "Cite the document in force"),
  ...dayPair(3, 4, "Measure the failures the average hides"),
  ...dayPair(3, 5, "Change one thing, then write the brief"),
  ...dayPair(4, 1, "Guard the tools, delete every store, and start the clock from the notice"),
  ...dayPair(4, 2, "Reconstruct the incident, then drop the stale hours"),
  ...dayPair(4, 3, "Hold the live desk while the campaign backlog runs"),
  ...dayPair(4, 4, "Survive a site failure, a partner timeout, and a real date"),
  ...dayPair(4, 5, "Connect the remaining systems, then propose what the client can run"),
];

const back: LecturePage[] = [
  { slug: "glossary", file: "glossary.md", title: "Glossary", line: "Course words and the professional terms the chapters introduce.", kind: "back" },
  { slug: "artifacts", file: "artifacts.md", title: "Artifact catalog", line: "The professional bar for the written pieces each day produces.", kind: "back" },
  { slug: "frameworks", file: "frameworks.md", title: "Frameworks", line: "The decision frames the chapters teach once and reuse.", kind: "back" },
  { slug: "sources", file: "sources.md", title: "Sources", line: "Public sources the chapters draw from. Summaries only.", kind: "back" },
];

export const lectureHome = {
  file: "README.md",
  title: "Story",
  line: "One forward deployed engineer, from arrival to handover.",
} as const;

const plans: LecturePage[] = [
  {
    slug: "plan-master",
    file: "depth-plans/00-master-plan.md",
    title: "Instructor master plan",
    line: "The instructor brief for the twenty chapters.",
    kind: "plan",
    instructorOnly: true,
  },
  ...[1, 2, 3, 4].flatMap((week) =>
    [1, 2, 3, 4, 5].map((day) => plan(week, day)),
  ),
];

export const lecturePages: LecturePage[] = [...front, ...days, ...back, ...plans];

export function findLecture(slug: string): LecturePage | undefined {
  return lecturePages.find((page) => page.slug === slug);
}

export function visibleLectures(instructor: boolean): LecturePage[] {
  return instructor ? lecturePages : lecturePages.filter((page) => !page.instructorOnly);
}

export function lectureByFile(file: string): LecturePage | undefined {
  const clean = file.replace(/\\/g, "/");
  if (clean === lectureHome.file) return undefined;
  return lecturePages.find((page) => page.file === clean);
}

export function lecturePath(slug: string): string {
  return `/lectures/${slug}`;
}

export function isWeekLecture(page: LecturePage): boolean {
  return page.kind === "day" || page.kind === "expert";
}

export function lectureMenuLabel(page: LecturePage): string {
  if (page.kind === "day") return page.title;
  if (page.kind === "expert") return "Companion";
  return page.title;
}

function dayPair(week: number, lesson: number, title: string): LecturePage[] {
  return [day(week, lesson, title), expert(week, lesson, title)];
}

function day(week: number, lesson: number, title: string): LecturePage {
  const pad = (value: number) => String(value).padStart(2, "0");
  const lessonId = `w${pad(week)}-d${pad(lesson)}`;
  return {
    slug: lessonId,
    file: `Week ${pad(week)}/Day ${pad(lesson)}.md`,
    title,
    line: `Week ${week} Day ${pad(lesson)}`,
    kind: "day",
    week,
    day: lesson,
    lessonId,
  };
}

function plan(week: number, lesson: number): LecturePage {
  const pad = (value: number) => String(value).padStart(2, "0");
  return {
    slug: `plan-w${pad(week)}-d${pad(lesson)}`,
    file: `depth-plans/Week ${pad(week)} Day ${pad(lesson)}.md`,
    title: `Week ${week} Day ${pad(lesson)} instructor plan`,
    line: `Instructor brief for Week ${week} Day ${pad(lesson)}.`,
    kind: "plan",
    week,
    day: lesson,
    instructorOnly: true,
  };
}

function expert(week: number, lesson: number, title: string): LecturePage {
  const pad = (value: number) => String(value).padStart(2, "0");
  const lessonId = `w${pad(week)}-d${pad(lesson)}`;
  return {
    slug: `${lessonId}-expert`,
    file: `Week ${pad(week)}/Day ${pad(lesson)}-expert.md`,
    title: `Week ${week} Day ${pad(lesson)} expert companion`,
    line: `Optional companion for ${title}.`,
    kind: "expert",
    week,
    day: lesson,
    lessonId,
  };
}

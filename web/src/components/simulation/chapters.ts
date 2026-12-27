export const learnerChapters = [
  {
    id: "overview",
    label: "The rehearsal",
    line: "From the first morning to a later client.",
  },
  {
    id: "client",
    label: "The client",
    line: "Who Al-Waha is, what they asked for, and where a system is allowed to run.",
  },
  {
    id: "world",
    label: "The world",
    line: "The places, the documents, the nine problems, and the people.",
  },
  {
    id: "mornings",
    label: "Twenty mornings",
    line: "What arrives each day, and which earlier design that file can overturn.",
  },
] as const;

export const facilitatorChapters = [
  {
    id: "build",
    label: "How the world is built",
    line: "How Python writes each morning, how checks judge the work, and how a designer adds a day.",
  },
] as const;

export const chapters = [...learnerChapters, ...facilitatorChapters];

export type ChapterId = (typeof chapters)[number]["id"];
export type SimulationChapter = (typeof chapters)[number];

export function visibleChapters(instructor: boolean): SimulationChapter[] {
  return instructor ? [...chapters] : [...learnerChapters];
}

export function isChapter(value: string): value is ChapterId {
  return chapters.some((chapter) => chapter.id === value);
}

export function isLearnerChapter(value: string): boolean {
  return learnerChapters.some((chapter) => chapter.id === value);
}

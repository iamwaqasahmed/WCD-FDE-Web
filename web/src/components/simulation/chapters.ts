export const learnerChapters = [
  {
    id: "overview",
    label: "The rehearsal",
    line: "From the first morning to the last rehearsal day.",
  },
  {
    id: "client",
    label: "The client",
    line: "Who Al-Waha is, what they asked for, and where a system is allowed to run.",
  },
  {
    id: "world",
    label: "The world",
    line: "The places, the documents, and the people a morning can open.",
  },
  {
    id: "mornings",
    label: "Twenty mornings",
    line: "Each morning adds a pack. Later files can overturn an earlier design.",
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

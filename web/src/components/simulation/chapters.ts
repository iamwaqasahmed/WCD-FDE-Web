export const chapters = [
  {
    id: "overview",
    label: "Overview",
    line: "The rehearsal, from the first morning to the real client.",
  },
  {
    id: "client",
    label: "The client",
    line: "Who Al-Waha is, what they asked for, and where a system is allowed to run.",
  },
  {
    id: "world",
    label: "The world",
    line: "The seed, the places, the documents, the nine problems, and the people.",
  },
  {
    id: "morning",
    label: "One morning",
    line: "How Python writes day 1, then day 2, then every morning after.",
  },
  {
    id: "mornings",
    label: "Twenty mornings",
    line: "What arrives each day, and which earlier design that file overturns.",
  },
  {
    id: "checks",
    label: "The checks",
    line: "How a day’s work is judged, and how this site runs the grader.",
  },
  {
    id: "next",
    label: "The next day",
    line: "The files a course designer adds when the rehearsal needs another morning.",
  },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

export function isChapter(value: string): value is ChapterId {
  return chapters.some((chapter) => chapter.id === value);
}

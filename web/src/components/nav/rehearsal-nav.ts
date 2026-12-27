import type { CatalogLesson } from "@/content/types";
import type { ProductNavItem } from "./nav-types";
import type { ChapterId, SimulationChapter } from "@/components/simulation/chapters";

export type RehearsalPlace = "home" | "explain" | "week" | "day";

export function rehearsalNavItems({
  place,
  week,
  lessons = [],
}: {
  place: RehearsalPlace;
  week?: number;
  lessons?: CatalogLesson[];
}): ProductNavItem[] {
  return [
    { id: "home", href: "/simulation", label: "Home", current: place === "home" },
    { id: "explain", href: "/simulation/explain", label: "How it works", current: place === "explain" },
    ...[1, 2, 3, 4].map((number) => ({
      id: `week-${number}`,
      href: weekHref(number, place, lessons),
      label: `Week ${number}`,
      current: week === number,
      splitBefore: number === 1,
    })),
  ];
}

export function rehearsalDayItems({
  week,
  activeId,
  lessons,
}: {
  week: number;
  activeId?: string;
  lessons: CatalogLesson[];
}): ProductNavItem[] {
  return lessons
    .filter((lesson) => lesson.module === week)
    .map((lesson) => ({
      id: lesson.id,
      href: lesson.locked ? undefined : `/lessons/${lesson.id}`,
      label: `Day ${lesson.lesson}`,
      current: lesson.id === activeId,
      disabled: lesson.locked,
    }));
}

export function rehearsalChapterItems({
  chapters,
  active,
  onSelect,
}: {
  chapters: SimulationChapter[];
  active: ChapterId;
  onSelect: (id: ChapterId) => void;
}): ProductNavItem[] {
  return chapters.map((chapter) => ({
    id: chapter.id,
    label: chapter.label,
    current: chapter.id === active,
    onSelect: () => onSelect(chapter.id),
  }));
}

function weekHref(week: number, place: RehearsalPlace, lessons: CatalogLesson[]): string {
  if (place === "home") return `/simulation#week-${week}`;
  const days = lessons.filter((lesson) => lesson.module === week);
  const open = days.find((lesson) => !lesson.locked) ?? days[0];
  return open ? `/lessons/${open.id}` : `/simulation#week-${week}`;
}

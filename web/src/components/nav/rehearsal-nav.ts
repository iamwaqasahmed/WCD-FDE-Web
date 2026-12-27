import type { CatalogLesson } from "@/content/types";
import type { ProductNavItem } from "./nav-types";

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
    })),
  ];
}

function weekHref(week: number, place: RehearsalPlace, lessons: CatalogLesson[]): string {
  if (place === "home") return `/simulation#week-${week}`;
  const days = lessons.filter((lesson) => lesson.module === week);
  const open = days.find((lesson) => !lesson.locked) ?? days[0];
  return open ? `/lessons/${open.id}` : `/simulation#week-${week}`;
}

import type { CatalogLesson } from "@/content/types";
import type { ChapterId, SimulationChapter } from "@/components/simulation/chapters";
import type { ProductMenu, ProductMove, ProductNavItem } from "./nav-types";

export type RehearsalPlace = "home" | "explain" | "week" | "day";

export function rehearsalMenu({
  place,
  begun,
  continueHref,
  continueId,
  activeId,
  back,
  forward,
}: {
  place: RehearsalPlace;
  begun: boolean;
  continueHref: string;
  continueId?: string | null;
  activeId?: string;
  back?: ProductMove;
  forward?: ProductMove;
}): ProductMenu {
  return {
    label: "Rehearsal",
    items: rehearsalModeItems({ place, begun, continueHref, continueId, activeId }),
    back,
    forward,
  };
}

export function rehearsalModeItems({
  place,
  begun,
  continueHref,
  continueId,
  activeId,
}: {
  place: RehearsalPlace;
  begun: boolean;
  continueHref: string;
  continueId?: string | null;
  activeId?: string;
}): ProductNavItem[] {
  return [
    { id: "home", href: "/simulation", label: "Twenty mornings", current: place === "home" },
    { id: "explain", href: "/simulation/explain", label: "How it works", current: place === "explain" },
    {
      id: "continue",
      href: continueHref,
      label: begun ? "Continue" : "Start Day 1",
      current: Boolean(activeId && continueId && activeId === continueId),
      splitBefore: true,
    },
  ];
}

export function rehearsalHomeMoves(continueHref: string, begun: boolean): { back: ProductMove; forward: ProductMove } {
  return {
    back: { label: "Back", disabled: true },
    forward: { href: continueHref, label: begun ? "Continue the rehearsal" : "Start Day 1" },
  };
}

export function rehearsalDayMoves({
  lessons,
  activeId,
  continueHref,
  begun,
}: {
  lessons: CatalogLesson[];
  activeId?: string;
  continueHref: string;
  begun: boolean;
}): { back: ProductMove; forward: ProductMove } {
  if (!activeId) {
    return {
      back: { href: "/simulation", label: "Back to twenty mornings" },
      forward: { href: continueHref, label: begun ? "Continue the rehearsal" : "Start Day 1" },
    };
  }

  const ordered = orderedLessons(lessons);
  const index = ordered.findIndex((lesson) => lesson.id === activeId);
  const previous = index > 0 ? ordered[index - 1] : null;
  const next = index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : null;

  return {
    back: previous
      ? previous.locked
        ? { label: `Day ${previous.lesson} is locked`, disabled: true }
        : { href: `/lessons/${previous.id}`, label: `Back to Day ${previous.lesson}` }
      : { href: "/simulation", label: "Back to twenty mornings" },
    forward: next
      ? next.locked
        ? { label: `Day ${next.lesson} opens after this day's checks`, disabled: true }
        : { href: `/lessons/${next.id}`, label: `Forward to Day ${next.lesson}` }
      : index >= 0
        ? { href: "/simulation/complete", label: "Forward to completion" }
        : { href: continueHref, label: begun ? "Continue the rehearsal" : "Start Day 1" },
  };
}

export function rehearsalChapterMoves({
  chapters,
  active,
  continueHref,
  begun,
  onSelect,
}: {
  chapters: SimulationChapter[];
  active: ChapterId;
  continueHref: string;
  begun: boolean;
  onSelect: (id: ChapterId) => void;
}): { back: ProductMove; forward: ProductMove } {
  const index = chapters.findIndex((chapter) => chapter.id === active);
  const previous = index > 0 ? chapters[index - 1] : null;
  const next = index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : null;

  return {
    back: previous
      ? { label: `Back to ${previous.label}`, onSelect: () => onSelect(previous.id) }
      : { href: "/simulation", label: "Back to twenty mornings" },
    forward: next
      ? { label: `Forward to ${next.label}`, onSelect: () => onSelect(next.id) }
      : { href: continueHref, label: begun ? "Continue the rehearsal" : "Start Day 1" },
  };
}

function orderedLessons(lessons: CatalogLesson[]): CatalogLesson[] {
  return [...lessons].sort((a, b) => a.module - b.module || a.lesson - b.lesson);
}

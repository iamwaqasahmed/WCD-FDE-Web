"use client";

import type { ReactNode } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { CourseFrame } from "@/components/nav/CourseFrame";
import {
  rehearsalDayMoves,
  rehearsalHomeMoves,
  rehearsalMenu,
  type RehearsalPlace,
} from "@/components/nav/rehearsal-nav";
import type { ProductMove } from "@/components/nav/nav-types";
import type { CatalogLesson } from "@/content/types";
import { RehearsalPane } from "./RehearsalPane";

export function RehearsalFrame({
  place,
  week,
  activeId,
  pane,
  paneLabel = "Contents",
  paneRailLabel = "Contents",
  back,
  forward,
  tools,
  fill,
  footer = true,
  children,
}: {
  place: RehearsalPlace;
  week?: number;
  activeId?: string;
  pane?: ReactNode;
  paneLabel?: string;
  paneRailLabel?: string;
  back?: ProductMove;
  forward?: ProductMove;
  tools?: ReactNode;
  fill?: boolean;
  footer?: boolean;
  children: ReactNode;
}) {
  const { catalog, begun, continueId } = useCourseCatalog();
  const continueHref = continueId ? `/lessons/${continueId}` : "/lessons/w01-d01";
  const moves = defaultMoves({
    place,
    activeId,
    lessons: catalog?.lessons ?? [],
    continueHref,
    begun,
    back,
    forward,
  });
  const defaultPane = pane ? null : (
    <RehearsalPane modules={catalog?.modules ?? []} lessons={catalog?.lessons ?? []} activeId={activeId} />
  );

  return (
    <CourseFrame
      section="rehearsal"
      place={placeLabel(place, week, catalog?.lessons.find((lesson) => lesson.id === activeId)?.lesson)}
      menu={rehearsalMenu({
        place,
        begun,
        continueHref,
        continueId,
        activeId,
        back: moves.back,
        forward: moves.forward,
      })}
      pane={pane ?? defaultPane}
      paneLabel={paneLabel}
      paneRailLabel={paneRailLabel}
      tools={tools}
      fill={fill}
      footer={footer && !fill ? <CourseFooter href="/simulation" label="Rehearsal home" /> : null}
    >
      {children}
    </CourseFrame>
  );
}

function defaultMoves({
  place,
  activeId,
  lessons,
  continueHref,
  begun,
  back,
  forward,
}: {
  place: RehearsalPlace;
  activeId?: string;
  lessons: CatalogLesson[];
  continueHref: string;
  begun: boolean;
  back?: ProductMove;
  forward?: ProductMove;
}): { back: ProductMove; forward: ProductMove } {
  if (back || forward) {
    return {
      back: back ?? { label: "Back", disabled: true },
      forward: forward ?? { label: "Forward", disabled: true },
    };
  }
  if (place === "day") return rehearsalDayMoves({ lessons, activeId, continueHref, begun });
  if (place === "explain") {
    return {
      back: { href: "/simulation", label: "Back to twenty mornings" },
      forward: { href: continueHref, label: begun ? "Continue the rehearsal" : "Start Day 1" },
    };
  }
  return rehearsalHomeMoves(continueHref, begun);
}

function placeLabel(place: RehearsalPlace, week?: number, day?: number): string {
  if (place === "explain") return "Simulated Rehearsal · How it works";
  if (place === "day" && week && day) return `Week ${week} · Day ${day}`;
  if (place === "day" && week) return `Simulated Rehearsal · Week ${week}`;
  return "Simulated Rehearsal";
}

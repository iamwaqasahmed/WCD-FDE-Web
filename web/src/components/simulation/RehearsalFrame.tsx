"use client";

import type { ReactNode } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { CourseFrame } from "@/components/nav/CourseFrame";
import type { RehearsalPlace } from "@/components/nav/rehearsal-nav";
import { RehearsalPane } from "./RehearsalPane";

export function RehearsalFrame({
  place,
  week,
  activeId,
  pane,
  paneLabel = "Contents",
  paneRailLabel = "Contents",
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
  tools?: ReactNode;
  fill?: boolean;
  footer?: boolean;
  children: ReactNode;
}) {
  const { catalog } = useCourseCatalog();
  const defaultPane = pane ? null : (
    <RehearsalPane
      modules={catalog?.modules ?? []}
      lessons={catalog?.lessons ?? []}
      activeId={activeId}
      explain={place === "explain"}
    />
  );

  return (
    <CourseFrame
      section="rehearsal"
      place={placeLabel(place, week, catalog?.lessons.find((lesson) => lesson.id === activeId)?.lesson)}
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

function placeLabel(place: RehearsalPlace, week?: number, day?: number): string {
  if (place === "explain") return "Simulated Rehearsal · How it works";
  if (place === "day" && week && day) return `Week ${week} · Day ${day}`;
  if (place === "day" && week) return `Simulated Rehearsal · Week ${week}`;
  return "Simulated Rehearsal";
}

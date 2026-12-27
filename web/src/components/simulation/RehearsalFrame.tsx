"use client";

import type { ReactNode } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { rehearsalNavItems, type RehearsalPlace } from "@/components/nav/rehearsal-nav";
import { RehearsalPane } from "./RehearsalPane";

export function RehearsalFrame({
  place,
  week,
  activeId,
  pane,
  paneLabel = "Twenty days",
  paneRailLabel = "Days",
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
  return (
    <CourseFrame
      section="rehearsal"
      productLabel="Simulated Rehearsal"
      items={rehearsalNavItems({ place, week, lessons: catalog?.lessons })}
      pane={pane ?? <RehearsalPane activeId={activeId} />}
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

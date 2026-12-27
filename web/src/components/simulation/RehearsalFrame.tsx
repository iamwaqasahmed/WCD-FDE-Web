"use client";

import type { ReactNode } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { CourseFrame } from "@/components/nav/CourseFrame";
import {
  rehearsalDayItems,
  rehearsalNavItems,
  type RehearsalPlace,
} from "@/components/nav/rehearsal-nav";
import type { ProductNavItem } from "@/components/nav/nav-types";

export function RehearsalFrame({
  place,
  week,
  activeId,
  pane,
  paneLabel = "This morning",
  paneRailLabel = "Day",
  secondary,
  secondaryLabel,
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
  secondary?: ProductNavItem[];
  secondaryLabel?: string;
  tools?: ReactNode;
  fill?: boolean;
  footer?: boolean;
  children: ReactNode;
}) {
  const { catalog } = useCourseCatalog();
  const dayRow =
    place === "day" && week
      ? rehearsalDayItems({ week, activeId, lessons: catalog?.lessons ?? [] })
      : undefined;

  return (
    <CourseFrame
      section="rehearsal"
      productLabel="Simulated Rehearsal"
      items={rehearsalNavItems({ place, week, lessons: catalog?.lessons })}
      secondary={secondary ?? dayRow}
      secondaryLabel={secondaryLabel ?? (dayRow ? "Days this week" : undefined)}
      pane={pane}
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

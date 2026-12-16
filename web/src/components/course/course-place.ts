import type { CatalogLesson, CourseModule } from "@/content/types";
import { moduleStanding, type ModuleStanding } from "./module-status";

export type WeekPlace = {
  module: CourseModule;
  standing: ModuleStanding;
};

export function placeWeeks(modules: CourseModule[], lessons: CatalogLesson[], continueId: string | null): WeekPlace[] {
  return modules.map((module) => {
    const days = lessons.filter((lesson) => lesson.module === module.number);
    const here = days.some((lesson) => lesson.id === continueId);
    return { module, standing: moduleStanding(days, here) };
  });
}

export function currentWeek(weeks: WeekPlace[]): WeekPlace | null {
  return weeks.find((week) => week.standing === "here") ?? weeks.find((week) => week.standing === "open") ?? weeks[0] ?? null;
}

export function weekStandingLabel(standing: ModuleStanding): string {
  if (standing === "here") return "This week";
  if (standing === "done") return "Complete";
  if (standing === "ahead") return "Opens later";
  return "Ready";
}

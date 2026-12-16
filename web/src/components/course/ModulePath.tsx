import type { CatalogLesson, CourseModule } from "@/content/types";
import { PathDay } from "./PathDay";

const weekBar: Record<number, string> = {
  1: "bg-pine",
  2: "bg-[#0f5c62]",
  3: "bg-gold",
  4: "bg-clay",
};

export function ModulePath({ modules, lessons }: { modules: CourseModule[]; lessons: CatalogLesson[] }) {
  return (
    <ol className="mt-10 grid gap-10 lg:grid-cols-2">
      {modules.map((module) => {
        const days = lessons.filter((lesson) => lesson.module === module.number).sort((a, b) => a.lesson - b.lesson);
        return (
          <li key={module.number} className="min-w-0">
            <div className="flex items-center gap-3">
              <span className={`h-5 w-1 shrink-0 rounded-full ${weekBar[module.number] ?? "bg-pine"}`} aria-hidden />
              <p className="text-xs font-semibold tracking-[0.12em] text-gold uppercase">Week {module.number}</p>
              <p className="serif min-w-0 truncate text-lg text-ink">{module.title}</p>
            </div>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">{module.arc}</p>
            <ol className="mt-3 grid gap-1">
              {days.map((lesson) => (
                <li key={lesson.id}>
                  <PathDay lesson={lesson} />
                </li>
              ))}
            </ol>
          </li>
        );
      })}
    </ol>
  );
}

import type { CatalogLesson, CourseModule } from "@/content/types";
import { ModulePath } from "./ModulePath";

export function ProgramOverview({ modules, lessons }: { modules: CourseModule[]; lessons: CatalogLesson[] }) {
  if (modules.length === 0) return null;
  return (
    <section id="overview" className="scroll-mt-20 border-t border-line bg-paper-2/70 py-14 lg:py-16" aria-labelledby="overview-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Program overview</p>
        <h2 id="overview-heading" className="serif mt-2 max-w-xl text-3xl leading-tight text-ink">
          The shape of the four weeks
        </h2>
        <p className="mt-2 max-w-2xl text-ink-soft">Each week has one idea. Each day names the work inside it.</p>
        <ModulePath modules={modules} lessons={lessons} />
      </div>
    </section>
  );
}

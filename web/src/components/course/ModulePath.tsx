import { CheckMark, LockMark } from "@/components/ui/marks";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { CourseModule } from "@/content/types";
import { type ModuleStanding } from "./module-status";

export function ModulePath({
  modules,
  progress,
}: {
  modules: CourseModule[];
  progress: Record<number, { passed: number; total: number; standing: ModuleStanding }>;
}) {
  return (
    <ol className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {modules.map((module) => {
        const count = progress[module.number] ?? { passed: 0, total: 0, standing: "open" as const };
        return (
          <li key={module.number} className={`course-week-card min-w-0 rounded-2xl px-4 py-4 ${frame(count.standing)}`}>
            <div className="flex items-start justify-between gap-2">
              <p className="mono text-xs font-medium text-on-pine-soft">Week {String(module.number).padStart(2, "0")}</p>
              <StandingMark standing={count.standing} />
            </div>
            <p
              className={`serif mt-1 text-base leading-snug ${count.standing === "ahead" ? "text-on-pine-soft" : "text-on-pine"}`}
            >
              {module.title}
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-on-pine-soft">{module.outcome}</p>
            {count.standing !== "ahead" ? (
              <ProgressBar
                className="mt-3"
                tone="chrome"
                compact
                value={count.passed}
                max={count.total}
                label={`${module.title}: ${count.passed} of ${count.total}`}
              />
            ) : (
              <p className="mt-3 text-xs text-on-pine-soft">Opens when the prior week is complete</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function StandingMark({ standing }: { standing: ModuleStanding }) {
  if (standing === "here") {
    return (
      <span className="rounded-full bg-gold-bright px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-pine-deep uppercase">
        Now
      </span>
    );
  }
  if (standing === "done") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-bright">
        <CheckMark className="size-3.5" />
        Done
      </span>
    );
  }
  if (standing === "ahead") {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-on-pine-quiet">
        <LockMark className="size-3" />
      </span>
    );
  }
  return null;
}

function frame(standing: ModuleStanding): string {
  if (standing === "here") return "border border-gold-bright/55 bg-white/14 ring-1 ring-gold-bright/30";
  if (standing === "done") return "border border-white/20 bg-white/10";
  if (standing === "ahead") return "border border-white/10 bg-black/20";
  return "border border-white/18 bg-white/8";
}
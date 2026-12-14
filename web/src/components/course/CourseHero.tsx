import { courseTagline } from "@/content/course-marketing";
import { CourseStatsRow } from "./CourseStatsRow";

export function CourseHero() {
  return (
    <div className="rise max-w-3xl lg:max-w-none">
      <p className="inline-flex items-center gap-2 text-sm font-semibold text-gold-bright">
        <span className="size-1.5 rounded-full bg-gold-bright" aria-hidden />
        Self-paced · Forward deployed engineering
      </p>
      <h1 className="serif mt-4 text-4xl leading-[1.05] tracking-tight text-on-pine sm:text-5xl lg:text-[3.25rem]">
        Al-Waha Health Cluster
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-on-pine-body">{courseTagline}</p>
      <div className="mt-8">
        <CourseStatsRow tone="hero" />
      </div>
    </div>
  );
}
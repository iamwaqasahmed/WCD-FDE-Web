import { courseStats } from "@/content/course-marketing";

export function CourseStatsRow({ tone = "hero" }: { tone?: "hero" | "page" }) {
  const hero = tone === "hero";
  return (
    <dl className={`grid grid-cols-2 gap-3 sm:grid-cols-4 ${hero ? "text-on-pine" : "text-ink"}`}>
      {courseStats.map((stat) => (
        <div
          key={stat.label}
          className={
            hero
              ? "rounded-xl border border-white/15 bg-white/10 px-3 py-2.5"
              : "rounded-xl border border-line bg-paper-raised px-3 py-2.5"
          }
        >
          <dt className={`text-xs font-medium ${hero ? "text-on-pine-soft" : "text-ink-soft"}`}>{stat.label}</dt>
          <dd className={`mt-0.5 text-sm font-semibold ${hero ? "text-on-pine" : "text-ink"}`}>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
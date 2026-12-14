import { Skeleton } from "@/components/ui/Skeleton";

/** Loading state for the dynamic catalog slice only (footer sections still render from the server page). */
export function CourseHomeSkeleton() {
  return (
    <>
      <div className="course-nav px-6">
        <div className="mx-auto flex h-[var(--course-bar)] max-w-7xl items-center justify-between">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-2 w-40" />
        </div>
      </div>
      <div className="course-hero px-6 py-12 lg:px-8 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_22rem]">
          <div>
            <Skeleton className="h-3 w-40 bg-white/10" />
            <Skeleton className="mt-4 h-12 w-full max-w-md bg-white/10" />
            <Skeleton className="mt-4 h-4 w-full max-w-lg bg-white/10" />
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Skeleton className="h-14 bg-white/10" />
              <Skeleton className="h-14 bg-white/10" />
              <Skeleton className="h-14 bg-white/10" />
              <Skeleton className="h-14 bg-white/10" />
            </div>
          </div>
          <Skeleton className="h-48 rounded-2xl bg-white/10" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-6 h-40 w-full rounded-2xl" />
      </div>
    </>
  );
}
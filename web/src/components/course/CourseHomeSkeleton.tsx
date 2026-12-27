import { Skeleton } from "@/components/ui/Skeleton";

/** Loading state for the dynamic catalog slice only (footer sections still render from the server page). */
export function CourseHomeSkeleton({ embedded = false }: { embedded?: boolean }) {
  return (
    <>
      {embedded ? null : (
        <div className="course-nav px-6">
          <div className="mx-auto flex h-[var(--course-bar)] max-w-7xl items-center justify-between">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-8 w-40" />
          </div>
        </div>
      )}
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-6 h-40 w-full rounded-2xl" />
      </div>
    </>
  );
}
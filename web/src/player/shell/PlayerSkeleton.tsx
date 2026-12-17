import { Skeleton } from "@/components/ui/Skeleton";

export function PlayerSkeleton() {
  return (
    <div className="player-shell flex h-dvh flex-col overflow-hidden bg-paper" aria-hidden>
      <div className="player-chrome px-4">
        <div className="flex h-[var(--course-bar)] items-center gap-4">
          <Skeleton className="h-5 w-20 bg-white/15" />
          <Skeleton className="h-4 w-64 bg-white/15" />
        </div>
      </div>
      <div className="grid min-h-0 flex-1 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="course-menu hidden content-start gap-1 p-3 lg:grid">
          <Skeleton className="h-12" />
          <Skeleton className="h-12" />
          <Skeleton className="h-12" />
          <Skeleton className="h-12" />
          <Skeleton className="h-12" />
        </div>
        <div className="max-w-[34rem] px-6 py-8 lg:px-10">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="mt-3 h-9 w-2/3" />
          <Skeleton className="mt-6 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-5/6" />
          <Skeleton className="mt-2 h-4 w-4/6" />
        </div>
      </div>
    </div>
  );
}

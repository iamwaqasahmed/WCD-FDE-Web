import { Skeleton } from "@/components/ui/Skeleton";

export function PlayerSkeleton() {
  return (
    <div className="player-shell flex h-dvh flex-col overflow-hidden bg-paper" aria-hidden>
      <div className="course-nav px-5">
        <div className="flex h-[var(--site-bar)] items-center justify-between">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-8 w-32" />
        </div>
      </div>
      <div className="product-bar px-5">
        <div className="flex h-[var(--product-bar)] items-center gap-2">
          <Skeleton className="h-7 w-16" />
          <Skeleton className="h-7 w-24" />
          <Skeleton className="h-7 w-16" />
        </div>
      </div>
      <div className="grid min-h-0 flex-1 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
        <div className="nav-pane hidden content-start gap-1 p-3 lg:grid">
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

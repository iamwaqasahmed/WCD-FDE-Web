import { ButtonLink } from "@/components/ui/Button";
import type { LectureCard } from "@/server/lectures";

export function LectureLock({ page }: { page: LectureCard }) {
  return (
    <div className="rounded-2xl border border-line bg-paper-raised px-6 py-8">
      <p className="text-sm font-semibold text-lock">This chapter is outside the free sample</p>
      <p className="mt-3 max-w-xl text-ink-soft">
        The preface, how to use this book, the competency model, the lifecycle, and Chapter 1 stay free. Enrollment for
        the full book is closed until checkout is live.
      </p>
      <ButtonLink href="/lectures/w01-d01?mode=core" className="mt-5">
        Open the Chapter 1 sample
      </ButtonLink>
      <p className="sr-only">{page.title} is closed.</p>
    </div>
  );
}

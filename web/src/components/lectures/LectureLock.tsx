import { ButtonLink } from "@/components/ui/Button";
import { LockMark } from "@/components/ui/marks";
import type { LectureCard } from "@/server/lectures";

export function LectureLock({ page }: { page: LectureCard }) {
  return (
    <div className="rounded-2xl border border-line bg-paper-raised px-6 py-8">
      <p className="inline-flex items-center gap-2 text-sm font-semibold text-lock">
        <LockMark className="size-4" />
        This chapter opens with the day
      </p>
      <p className="mt-3 max-w-xl text-ink-soft">
        Finish the previous day&apos;s checks first. The lecture notes follow the same order as the course, so a later
        morning stays closed until that day is open.
      </p>
      <ButtonLink href="/course" className="mt-5">
        Back to the course
      </ButtonLink>
      <p className="sr-only">{page.title} is locked.</p>
    </div>
  );
}

import { ButtonLink } from "@/components/ui/Button";
import { lecturePath, type LecturePage } from "@/content/lectures";

export function LecturePager({
  previous,
  next,
  lessonId,
  locked,
}: {
  previous: LecturePage | null;
  next: LecturePage | null;
  lessonId?: string;
  locked: boolean;
}) {
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
      {previous ? (
        <ButtonLink href={lecturePath(previous.slug)} variant="quiet">
          Back
        </ButtonLink>
      ) : (
        <ButtonLink href="/lectures" variant="quiet">
          The book
        </ButtonLink>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {lessonId && !locked ? (
          <ButtonLink href={`/lessons/${lessonId}`} variant="quiet">
            Open the lab
          </ButtonLink>
        ) : null}
        {next ? (
          <ButtonLink href={lecturePath(next.slug)}>Next: {next.kind === "day" ? next.line : next.title}</ButtonLink>
        ) : (
          <ButtonLink href="/course">The course</ButtonLink>
        )}
      </div>
    </div>
  );
}

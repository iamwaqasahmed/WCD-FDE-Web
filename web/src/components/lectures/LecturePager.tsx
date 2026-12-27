import { ButtonLink } from "@/components/ui/Button";
import { lectureMenuLabel, lecturePath, type LecturePage } from "@/content/lectures";

export function LecturePager({
  previous,
  next,
  lessonId,
  locked,
  canSimulate,
}: {
  previous: LecturePage | null;
  next: LecturePage | null;
  lessonId?: string;
  locked: boolean;
  canSimulate: boolean;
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
        {lessonId && !locked && canSimulate ? (
          <ButtonLink href={`/lessons/${lessonId}`} variant="quiet">
            Optional simulation morning
          </ButtonLink>
        ) : null}
        {next ? (
          <ButtonLink href={lecturePath(next.slug)}>Next: {lectureMenuLabel(next)}</ButtonLink>
        ) : (
          <ButtonLink href="/book">Book home</ButtonLink>
        )}
      </div>
    </div>
  );
}

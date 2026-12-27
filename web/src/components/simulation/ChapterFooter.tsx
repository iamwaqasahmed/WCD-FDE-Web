import { Button, ButtonLink } from "@/components/ui/Button";
import { type ChapterId, type SimulationChapter } from "./chapters";

export function ChapterFooter({
  chapters,
  active,
  begun,
  continueHref,
  onSelect,
}: {
  chapters: SimulationChapter[];
  active: ChapterId;
  begun: boolean;
  continueHref: string;
  onSelect: (id: ChapterId) => void;
}) {
  const index = chapters.findIndex((chapter) => chapter.id === active);
  const previous = index > 0 ? chapters[index - 1] : null;
  const next = index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : null;

  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
      <Button type="button" variant="quiet" disabled={!previous} onClick={() => previous && onSelect(previous.id)}>
        Back
      </Button>
      {next ? (
        <Button type="button" onClick={() => onSelect(next.id)}>
          Next: {next.label}
        </Button>
      ) : (
        <ButtonLink href={continueHref}>{begun ? "Continue the rehearsal" : "Start Day 1"}</ButtonLink>
      )}
    </div>
  );
}

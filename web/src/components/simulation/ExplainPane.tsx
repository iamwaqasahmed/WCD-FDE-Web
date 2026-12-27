import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import type { ChapterId, SimulationChapter } from "./chapters";

export function ExplainPane({
  chapters,
  active,
  onSelect,
}: {
  chapters: SimulationChapter[];
  active: ChapterId;
  onSelect: (id: ChapterId) => void;
}) {
  return (
    <div>
      <PaneGroup label="How it works">
        <PaneItem href="/simulation" title="Twenty mornings" />
        {chapters.map((chapter, index) => (
          <PaneItem
            key={chapter.id}
            current={chapter.id === active}
            mark={String(index + 1).padStart(2, "0")}
            title={chapter.label}
            detail={chapter.line}
            onSelect={() => onSelect(chapter.id)}
          />
        ))}
      </PaneGroup>
    </div>
  );
}

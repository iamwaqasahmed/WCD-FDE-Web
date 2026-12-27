import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import { storyMovements, storyPath } from "@/content/story";

export function StoryPane({ active }: { active?: string }) {
  return (
    <div>
      <PaneGroup label="Live Before Ramadan">
        <PaneItem href="/story" current={!active} mark="00" title="Opening" />
        {storyMovements.map((movement, index) => (
          <PaneItem
            key={movement.slug}
            href={storyPath(movement.slug)}
            current={movement.slug === active}
            mark={String(index + 1).padStart(2, "0")}
            title={movement.title}
            detail={movement.line}
          />
        ))}
      </PaneGroup>
    </div>
  );
}

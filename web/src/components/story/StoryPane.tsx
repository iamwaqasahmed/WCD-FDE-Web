import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import { storyMovements, storyPath } from "@/content/story";

export function StoryPane({
  active,
  headings = [],
}: {
  active?: string;
  headings?: string[];
}) {
  return (
    <div>
      <PaneGroup label="The engagement">
        <PaneItem href="/story" current={!active} mark="00" title="Opening" />
        {storyMovements.map((movement, index) => (
          <PaneItem
            key={movement.slug}
            href={storyPath(movement.slug)}
            current={movement.slug === active}
            mark={String(index + 1).padStart(2, "0")}
            title={movement.title}
          />
        ))}
      </PaneGroup>
      {headings.length > 0 ? (
        <PaneGroup label="In this sitting">
          {headings.map((label) => (
            <PaneItem key={label} href={`#${slugify(label)}`} title={label} />
          ))}
        </PaneGroup>
      ) : null}
    </div>
  );
}

function slugify(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

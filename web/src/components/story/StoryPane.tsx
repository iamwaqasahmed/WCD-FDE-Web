import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";

export function StoryPane({ headings }: { headings: string[] }) {
  return (
    <PaneGroup label="In this sitting">
      {headings.map((label) => (
        <PaneItem key={label} href={`#${slugify(label)}`} title={label} />
      ))}
    </PaneGroup>
  );
}

function slugify(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

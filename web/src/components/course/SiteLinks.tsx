import Link from "next/link";
import { simulationPath, storyPath, topicsPath, type SiteSection } from "@/content/routes";

const links = [
  { id: "topics", href: topicsPath, label: "Topics" },
  { id: "story", href: storyPath, label: "Story" },
  { id: "rehearsal", href: simulationPath, label: "Simulated Rehearsal" },
] as const;

export function SiteLinks({
  current,
  className = "",
}: {
  current: SiteSection;
  className?: string;
}) {
  const active =
    current === "library"
      ? "topics"
      : current === "book" || current === "lectures"
        ? "story"
        : current === "simulation" || current === "course"
          ? "rehearsal"
          : current;
  return (
    <nav className={`flex min-w-0 items-center gap-0.5 overflow-x-auto text-sm font-medium ${className}`} aria-label="Site">
      {links.map((link) => (
        <Link
          key={link.id}
          href={link.href}
          aria-current={active === link.id ? "page" : undefined}
          className={`focus-ring inline-flex min-h-9 items-center rounded-full px-2.5 ${face(active === link.id)}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function face(current: boolean): string {
  return current ? "bg-pine-mist text-pine" : "text-ink-soft hover:bg-pine-mist hover:text-pine";
}

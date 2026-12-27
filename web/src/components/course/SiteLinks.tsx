import Link from "next/link";
import { coursePath, lecturesPath, overviewPath, simulationPath, topicsPath, type SiteSection } from "@/content/routes";

const links = [
  { id: "overview", href: overviewPath, label: "Overview" },
  { id: "simulation", href: simulationPath, label: "Simulation" },
  { id: "lectures", href: lecturesPath, label: "Lectures" },
  { id: "topics", href: topicsPath, label: "Topics" },
  { id: "course", href: coursePath, label: "Course" },
] as const;

export function SiteLinks({
  current,
  className = "",
}: {
  current: SiteSection;
  className?: string;
}) {
  return (
    <nav className={`flex min-w-0 items-center gap-0.5 overflow-x-auto text-sm font-medium ${className}`} aria-label="Site">
      {links.map((link) => (
        <Link
          key={link.id}
          href={link.href}
          aria-current={current === link.id ? "page" : undefined}
          className={`focus-ring inline-flex min-h-9 items-center rounded-full px-2.5 ${face(current === link.id)}`}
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

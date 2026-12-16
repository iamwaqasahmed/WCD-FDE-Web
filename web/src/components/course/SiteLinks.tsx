import Link from "next/link";
import { coursePath, overviewPath, simulationPath } from "@/content/routes";

const links = [
  { id: "overview", href: overviewPath, label: "Overview", className: "hidden sm:inline-flex" },
  { id: "simulation", href: simulationPath, label: "Simulation", className: "inline-flex" },
  { id: "course", href: coursePath, label: "Course", className: "hidden sm:inline-flex" },
] as const;

export function SiteLinks({ current }: { current: "overview" | "simulation" | "course" }) {
  return (
    <nav className="flex min-w-0 items-center gap-0.5 text-sm font-medium" aria-label="Site">
      {links.map((link) => (
        <Link key={link.id} href={link.href} aria-current={current === link.id ? "page" : undefined} className={`focus-ring rounded-full px-2.5 py-1 ${link.className} ${face(current === link.id)}`}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function face(current: boolean): string {
  return current ? "bg-pine-mist text-pine" : "text-ink-soft hover:bg-pine-mist hover:text-pine";
}

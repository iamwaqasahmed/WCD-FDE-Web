import Link from "next/link";
import { ProgressBar } from "@/components/ui/ProgressBar";

const links = [
  { href: "#curriculum", label: "Curriculum" },
  { href: "#how", label: "How it works" },
  { href: "#outcomes", label: "Outcomes" },
];

export function CourseTopBar({ passed, total }: { passed: number; total: number }) {
  const label = `${passed} of ${total} passed`;
  return (
    <header className="course-nav sticky top-0 z-20 text-ink">
      <div className="mx-auto flex h-[var(--course-bar)] max-w-7xl items-center gap-4 px-6 lg:px-8">
        <Link href="/" className="focus-ring serif shrink-0 rounded-lg text-lg leading-none text-pine">
          Al-Waha
        </Link>
        <nav className="flex min-w-0 items-center gap-0.5 text-sm font-medium" aria-label="Course">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`focus-ring rounded-full px-2.5 py-1 text-ink-soft transition-colors hover:bg-pine-mist hover:text-pine ${
                index === 0 ? "" : index === 1 ? "hidden sm:inline-flex" : "hidden md:inline-flex"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex min-w-0 items-center gap-3 sm:w-56">
          <p className="hidden shrink-0 text-xs font-semibold text-pine sm:block">{label}</p>
          <ProgressBar className="min-w-0 flex-1" value={passed} max={total} label={label} />
        </div>
      </div>
    </header>
  );
}

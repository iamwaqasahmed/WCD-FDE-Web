import Link from "next/link";

export function CourseFooter({ href, label }: { href: string; label: string }) {
  return (
    <footer className="pine-band border-t-[3px] border-gold-bright">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="serif text-lg">Forward Deployed Engineering</p>
          <p className="mt-1 text-sm text-on-pine-soft">Field Library · The Book · Al-Waha Simulation</p>
        </div>
        <Link href={href} className="focus-ring-light text-sm font-semibold text-gold-bright hover:text-white">
          {label}
        </Link>
      </div>
    </footer>
  );
}
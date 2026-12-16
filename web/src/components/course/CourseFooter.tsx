import Link from "next/link";

export function CourseFooter({ href, label }: { href: string; label: string }) {
  return (
    <footer className="border-t-[3px] border-gold-bright bg-pine-deep text-on-pine">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="serif text-lg">Al-Waha Health Cluster</p>
          <p className="mt-1 text-sm text-on-pine-soft">Forward deployed engineering · Self-paced course player</p>
        </div>
        <Link href={href} className="focus-ring-light text-sm font-semibold text-gold-bright hover:text-white">
          {label}
        </Link>
      </div>
    </footer>
  );
}
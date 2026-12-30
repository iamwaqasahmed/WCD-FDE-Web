import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import type { SiteSection } from "@/content/routes";

export function MovedPage({
  current,
  title,
  body,
  href,
  label,
}: {
  current: SiteSection;
  title: string;
  body: string;
  href: string;
  label: string;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current={current} />
      <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <h1 className="serif text-4xl text-ink">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{body}</p>
        <p className="mt-6">
          <Link href={href} className="font-semibold text-pine hover:underline">
            {label}
          </Link>
        </p>
      </main>
      <CourseFooter href="/" label="Academy home" />
    </div>
  );
}

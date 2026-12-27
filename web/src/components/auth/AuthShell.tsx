import Link from "next/link";
import type { ReactNode } from "react";
import { AppearanceTools } from "@/components/course/AppearanceTools";
import { overviewPath } from "@/content/routes";

export function AuthShell({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <header className="course-nav sticky top-0 z-20">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-6 lg:px-8">
          <Link href={overviewPath} className="focus-ring serif rounded-lg text-lg leading-none text-pine">
            FDE
          </Link>
          <AppearanceTools />
        </div>
      </header>
      <main className="mx-auto flex max-w-md flex-col px-6 py-12">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Your course account</p>
        <h1 className="serif mt-2 text-4xl leading-tight text-ink">{title}</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">{body}</p>
        <div className="mt-8 rounded-2xl border border-line bg-paper-raised p-6 shadow-quiet">{children}</div>
      </main>
    </div>
  );
}

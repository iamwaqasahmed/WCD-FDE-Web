import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";
import { bookMovements } from "@/content/book-path";
import { lecturePath } from "@/content/lectures";
import type { LectureCard } from "@/server/lectures";
import { LectureMarkdown } from "./LectureMarkdown";
import { LectureRail } from "./LectureRail";

export function LecturesHome({
  heading,
  text,
  pages,
}: {
  heading: string;
  text: string;
  pages: LectureCard[];
}) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="story" />
      <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
        <LectureRail pages={pages} active="" />
        <main className="min-w-0">
          <header className="mx-auto max-w-5xl px-6 pt-10 lg:px-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Story</p>
            <h1 className="serif mt-2 text-4xl leading-tight text-ink">{heading}</h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Follow one forward deployed engineer from arrival to handover. Read the preface, then the chapters in
              order. A core read is 35 to 50 minutes. Companions are optional. The rehearsal is optional practice.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <ButtonLink href={lecturePath("preface")}>Begin the story</ButtonLink>
              <ButtonLink href="/lectures/w01-d01?mode=core" variant="quiet">
                Core-read Chapter 1
              </ButtonLink>
            </div>
          </header>
          <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
            <LectureMarkdown text={text} from="README.md" />
            <MovementLists pages={pages} />
          </div>
        </main>
      </div>
      <CourseFooter href="/story" label="Story" />
    </div>
  );
}

function MovementLists({ pages }: { pages: LectureCard[] }) {
  const bySlug = new Map(pages.map((page) => [page.slug, page]));
  return (
    <div className="mt-12 grid gap-8">
      <HomeGroup title="Front matter" pages={pages.filter((page) => page.kind === "front")} />
      {bookMovements.map((movement) => (
        <section key={movement.id}>
          <h2 className="serif text-2xl text-ink">{movement.title}</h2>
          <p className="mt-1 text-sm text-ink-soft">{movement.line}</p>
          <ul className="mt-3 grid gap-2">
            {movement.slugs.flatMap((slug) => {
              const day = bySlug.get(slug);
              const expert = bySlug.get(`${slug}-expert`);
              return [day, expert].filter(Boolean).map((page) => <ChapterLink key={page!.slug} page={page!} />);
            })}
          </ul>
        </section>
      ))}
      <HomeGroup title="Back matter" pages={pages.filter((page) => page.kind === "back")} />
      <HomeGroup title="Instructor" pages={pages.filter((page) => page.kind === "plan")} />
    </div>
  );
}

function HomeGroup({ title, pages }: { title: string; pages: LectureCard[] }) {
  if (!pages.length) return null;
  return (
    <section>
      <h2 className="serif text-2xl text-ink">{title}</h2>
      <ul className="mt-3 grid gap-2">
        {pages.map((page) => (
          <ChapterLink key={page.slug} page={page} />
        ))}
      </ul>
    </section>
  );
}

function ChapterLink({ page }: { page: LectureCard }) {
  return (
    <li>
      <Link
        href={lecturePath(page.slug)}
        className="focus-ring flex items-start justify-between gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3 hover:border-pine/30"
      >
        <span>
          <span className="block font-semibold text-ink">{page.heading}</span>
          <span className="mt-0.5 block text-sm text-ink-soft">{page.line}</span>
        </span>
        <span className="text-sm font-semibold text-pine">{page.locked ? "Sample only" : "Read"}</span>
      </Link>
    </li>
  );
}

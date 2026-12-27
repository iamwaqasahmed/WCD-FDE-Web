import { findLecture, lectureHome, lecturePages, type LecturePage } from "@/content/lectures";
import { lectureBody, lectureHeading, readLecture } from "./lecture-paths";
import { hideInstructorSpine, keepNumberedSections, sectionHeadings } from "./markdown-sections";
import { coreReadSections } from "@/content/book-path";
import { canOpenBook, readEntitlements } from "./entitlements";

export type LectureCard = LecturePage & {
  heading: string;
  locked: boolean;
};

export type LecturePayload = LectureCard & {
  text: string;
  previous: LecturePage | null;
  next: LecturePage | null;
  headings: { id: string; label: string; n: number | null }[];
  mode: "core" | "full";
  sample: boolean;
};

export async function lectureCatalog(userId: string | null): Promise<LectureCard[]> {
  const owned = await readEntitlements(userId);
  return lecturePages.map((page) => cardFor(page, owned));
}

export async function lectureHomePayload(): Promise<{ heading: string; text: string }> {
  const text = readLecture(lectureHome.file);
  return { heading: lectureHeading(text, lectureHome.title), text: lectureBody(text) };
}

export async function lecturePayload(
  slug: string,
  userId: string | null,
  mode: "core" | "full" = "full",
): Promise<LecturePayload | { error: string; status: number }> {
  const page = findLecture(slug);
  if (!page) return { error: "Unknown lecture page.", status: 404 };
  const owned = await readEntitlements(userId);
  const card = cardFor(page, owned);
  const neighbors = neighborsOf(page.slug);
  if (card.locked) {
    return { ...card, text: "", headings: [], mode, sample: false, ...neighbors };
  }
  const raw = readLecture(page.file);
  const body = lectureBody(raw);
  const text = page.kind === "day" && mode === "core" ? keepNumberedSections(body, coreReadSections) : body;
  return {
    ...card,
    heading: lectureHeading(raw, page.title),
    text,
    headings: sectionHeadings(page.kind === "day" && mode === "core" ? text : body),
    mode,
    sample: !owned.has("book"),
    ...neighbors,
  };
}

function cardFor(page: LecturePage, owned: Awaited<ReturnType<typeof readEntitlements>>): LectureCard {
  const locked = !canOpenBook(owned, page.slug);
  let heading = page.line || page.title;
  if (!locked) {
    try {
      heading = lectureHeading(readLecture(page.file), page.line || page.title);
    } catch {
      heading = page.line || page.title;
    }
  }
  return { ...page, heading, locked };
}

function neighborsOf(slug: string): { previous: LecturePage | null; next: LecturePage | null } {
  const index = lecturePages.findIndex((page) => page.slug === slug);
  return {
    previous: index > 0 ? lecturePages[index - 1] : null,
    next: index >= 0 && index < lecturePages.length - 1 ? lecturePages[index + 1] : null,
  };
}

export { hideInstructorSpine };

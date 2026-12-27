import { isUnlocked } from "@/content/lessons";
import { findLecture, lectureHome, lecturePages, type LecturePage } from "@/content/lectures";
import { lectureBody, lectureHeading, readLecture } from "./lecture-paths";
import { passedIds } from "./pass-store";

export type LectureCard = LecturePage & {
  heading: string;
  locked: boolean;
};

export type LecturePayload = LectureCard & {
  text: string;
  previous: LecturePage | null;
  next: LecturePage | null;
};

export async function lectureCatalog(userId: string | null): Promise<LectureCard[]> {
  const passed = userId ? await passedIds(userId) : new Set<string>();
  return lecturePages.map((page) => cardFor(page, passed));
}

export async function lectureHomePayload(): Promise<{ heading: string; text: string }> {
  const text = readLecture(lectureHome.file);
  return { heading: lectureHeading(text, lectureHome.title), text: lectureBody(text) };
}

export async function lecturePayload(
  slug: string,
  userId: string | null,
): Promise<LecturePayload | { error: string; status: number }> {
  const page = findLecture(slug);
  if (!page) return { error: "Unknown lecture page.", status: 404 };
  const passed = userId ? await passedIds(userId) : new Set<string>();
  const card = cardFor(page, passed);
  const neighbors = neighborsOf(page.slug);
  if (card.locked) {
    return { ...card, text: "", ...neighbors };
  }
  const raw = readLecture(page.file);
  return {
    ...card,
    heading: lectureHeading(raw, page.title),
    text: lectureBody(raw),
    ...neighbors,
  };
}

function cardFor(page: LecturePage, passed: Set<string>): LectureCard {
  const locked = (page.kind === "day" || page.kind === "expert") && page.lessonId ? !isUnlocked(page.lessonId, passed) : false;
  let heading = page.title;
  if (!locked) {
    try {
      heading = lectureHeading(readLecture(page.file), page.title);
    } catch {
      heading = page.title;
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

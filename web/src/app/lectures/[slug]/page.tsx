import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LectureReader } from "@/components/lectures/LectureReader";
import { findLecture } from "@/content/lectures";
import { getLearner } from "@/lib/learner";
import { lectureCatalog, lecturePayload } from "@/server/lectures";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = findLecture(slug);
  return {
    title: page ? `${page.title} — Lecture notes` : "Lecture notes — Al-Waha",
  };
}

export default async function LecturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const learner = await getLearner();
  const learnerId = learner?.id ?? null;
  const [page, pages] = await Promise.all([lecturePayload(slug, learnerId), lectureCatalog(learnerId)]);
  if ("status" in page) notFound();
  return <LectureReader page={page} pages={pages} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LectureReader } from "@/components/lectures/LectureReader";
import { findLecture } from "@/content/lectures";
import { getLearner } from "@/lib/learner";
import { canOpenSimulation, readEntitlements } from "@/server/entitlements";
import { lectureCatalog, lecturePayload } from "@/server/lectures";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = findLecture(slug);
  return {
    title: page ? `${page.title} — The Book` : "The Book — Forward Deployed Engineering",
  };
}

export default async function LecturePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ mode?: string }>;
}) {
  const { slug } = await params;
  const { mode } = await searchParams;
  const learner = await getLearner();
  const learnerId = learner?.id ?? null;
  const readMode = mode === "full" ? "full" : mode === "core" ? "core" : "full";
  const [page, pages, owned] = await Promise.all([
    lecturePayload(slug, learnerId, readMode),
    lectureCatalog(learnerId),
    readEntitlements(learnerId),
  ]);
  if ("status" in page) notFound();
  return <LectureReader page={page} pages={pages} canSimulate={canOpenSimulation(owned)} />;
}

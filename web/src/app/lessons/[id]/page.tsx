import { requirePageSession } from "@/lib/require-page-session";
import { LessonPageClient } from "./LessonPageClient";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requirePageSession(`/lessons/${id}`);
  return <LessonPageClient lessonId={id} />;
}
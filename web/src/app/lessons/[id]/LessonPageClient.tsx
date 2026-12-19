"use client";

import dynamic from "next/dynamic";
import { PlayerSkeleton } from "@/player/shell/PlayerSkeleton";

const LessonPlayer = dynamic(
  () => import("@/player/LessonPlayer").then((module) => ({ default: module.LessonPlayer })),
  { loading: () => <PlayerSkeleton />, ssr: false },
);

export function LessonPageClient({ lessonId }: { lessonId: string }) {
  if (!lessonId) return <PlayerSkeleton />;
  return <LessonPlayer lessonId={lessonId} />;
}

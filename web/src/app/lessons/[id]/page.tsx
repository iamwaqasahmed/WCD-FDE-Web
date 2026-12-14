"use client";

import dynamic from "next/dynamic";
import { useParams } from "next/navigation";
import { PlayerSkeleton } from "@/player/shell/PlayerSkeleton";

const LessonPlayer = dynamic(
  () => import("@/player/LessonPlayer").then((module) => ({ default: module.LessonPlayer })),
  { loading: () => <PlayerSkeleton />, ssr: false },
);

export default function LessonPage() {
  const params = useParams<{ id: string }>();
  const lessonId = params?.id;
  if (!lessonId || Array.isArray(lessonId)) return <PlayerSkeleton />;
  return <LessonPlayer lessonId={lessonId} />;
}
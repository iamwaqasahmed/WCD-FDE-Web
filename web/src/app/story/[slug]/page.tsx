import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryReader } from "@/components/story/StoryReader";
import { findMovement } from "@/content/story";
import { storyPayload } from "@/server/story";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const movement = findMovement(slug);
  return {
    title: movement ? `${movement.title} — Live Before Ramadan` : "Story — Forward Deployed Engineering",
  };
}

export default async function StoryMovementPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = storyPayload(slug);
  if ("status" in page) notFound();
  return <StoryReader page={page} />;
}

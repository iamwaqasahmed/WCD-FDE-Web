import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicReader } from "@/components/topics/TopicReader";
import { findTopic } from "@/content/topics";
import { getLearner } from "@/lib/learner";
import { topicCatalog, topicPayload } from "@/server/topics";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = findTopic(slug);
  return {
    title: page ? `${page.title} — Field Library` : "Field Library — Forward Deployed Engineering",
  };
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const learner = await getLearner();
  const learnerId = learner?.id ?? null;
  const [page, pages] = await Promise.all([topicPayload(slug, learnerId), topicCatalog(learnerId)]);
  if ("status" in page) notFound();
  return <TopicReader page={page} pages={pages} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicReader } from "@/components/topics/TopicReader";
import { findTopic } from "@/content/topics";
import { topicCatalog, topicPayload } from "@/server/topics";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = findTopic(slug);
  return {
    title: page ? `${page.title} — Topics` : "Topics — Al-Waha",
  };
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = topicPayload(slug);
  if ("status" in page) notFound();
  return <TopicReader page={page} pages={topicCatalog()} />;
}

import type { Metadata } from "next";
import { TopicsHome } from "@/components/topics/TopicsHome";
import { getLearner } from "@/lib/learner";
import { topicCatalog } from "@/server/topics";

export const metadata: Metadata = {
  title: "Field Library — Forward Deployed Engineering",
  description: "Independent FDE topics. Open any topic at any time.",
};

export default async function TopicsPage() {
  const learner = await getLearner();
  const pages = await topicCatalog(learner?.id ?? null);
  return <TopicsHome pages={pages} />;
}

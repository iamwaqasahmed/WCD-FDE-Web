import type { Metadata } from "next";
import { TopicsHome } from "@/components/topics/TopicsHome";
import { topicCatalog, topicHomePayload } from "@/server/topics";

export const metadata: Metadata = {
  title: "Topics — Al-Waha",
  description: "The independent FDE topic library. Open any topic at any time.",
};

export default function TopicsPage() {
  const home = topicHomePayload();
  const pages = topicCatalog();
  return <TopicsHome heading={home.heading} text={home.text} pages={pages} />;
}

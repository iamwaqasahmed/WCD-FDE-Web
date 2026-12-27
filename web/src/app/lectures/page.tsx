import type { Metadata } from "next";
import { LecturesHome } from "@/components/lectures/LecturesHome";
import { getLearner } from "@/lib/learner";
import { lectureCatalog, lectureHomePayload } from "@/server/lectures";

export const metadata: Metadata = {
  title: "Story — Forward Deployed Engineering",
  description: "The story of one forward deployed engineer, from arrival to handover.",
};

export default async function LecturesPage() {
  const learner = await getLearner();
  const [home, pages] = await Promise.all([lectureHomePayload(), lectureCatalog(learner?.id ?? null)]);
  return <LecturesHome heading={home.heading} text={home.text} pages={pages} />;
}

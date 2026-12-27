import type { Metadata } from "next";
import { LecturesHome } from "@/components/lectures/LecturesHome";
import { getLearner } from "@/lib/learner";
import { lectureCatalog, lectureHomePayload } from "@/server/lectures";

export const metadata: Metadata = {
  title: "The Book — Forward Deployed Engineering",
  description: "One sequential argument from arrival to handover.",
};

export default async function LecturesPage() {
  const learner = await getLearner();
  const [home, pages] = await Promise.all([lectureHomePayload(), lectureCatalog(learner?.id ?? null)]);
  return <LecturesHome heading={home.heading} text={home.text} pages={pages} />;
}

import type { Metadata } from "next";
import { LecturesHome } from "@/components/lectures/LecturesHome";
import { getLearner } from "@/lib/learner";
import { lectureCatalog, lectureHomePayload } from "@/server/lectures";

export const metadata: Metadata = {
  title: "Lecture notes — Al-Waha",
  description: "The FDE lecture book. Read each day's chapter before the lab.",
};

export default async function LecturesPage() {
  const learner = await getLearner();
  const [home, pages] = await Promise.all([lectureHomePayload(), lectureCatalog(learner?.id ?? null)]);
  return <LecturesHome heading={home.heading} text={home.text} pages={pages} />;
}

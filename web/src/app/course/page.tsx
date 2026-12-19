import type { Metadata } from "next";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseHome } from "@/components/course/CourseHome";
import { requirePageSession } from "@/lib/require-page-session";

export const metadata: Metadata = {
  title: "The course — Al-Waha",
  description: "Self-paced days for the Al-Waha Health Cluster rehearsal. Your place is kept with your account.",
};

export default async function CoursePage() {
  await requirePageSession("/course");
  return (
    <div className="min-h-screen bg-paper">
      <CourseHome />
      <CourseFooter href="#curriculum" label="Back to curriculum" />
    </div>
  );
}

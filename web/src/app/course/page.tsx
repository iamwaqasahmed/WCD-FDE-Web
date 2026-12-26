import type { Metadata } from "next";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseHome } from "@/components/course/CourseHome";

export const metadata: Metadata = {
  title: "The course — Al-Waha",
  description: "Self-paced days for the Al-Waha Health Cluster rehearsal. A guest place stays in this browser. An account keeps it.",
};

export default function CoursePage() {
  return (
    <div className="min-h-screen bg-paper">
      <CourseHome />
      <CourseFooter href="#curriculum" label="Back to curriculum" />
    </div>
  );
}

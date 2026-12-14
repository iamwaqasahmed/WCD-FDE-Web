import { CourseHome } from "@/components/course/CourseHome";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseHowItWorks } from "@/components/course/CourseHowItWorks";
import { CourseOutcomes } from "@/components/course/CourseOutcomes";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper">
      <CourseHome />
      <CourseHowItWorks />
      <CourseOutcomes />
      <CourseFooter />
    </div>
  );
}
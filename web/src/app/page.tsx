import { CourseFooter } from "@/components/course/CourseFooter";
import { ProgramHome } from "@/components/course/ProgramHome";
import { coursePath } from "@/content/routes";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper">
      <ProgramHome />
      <CourseFooter href={coursePath} label="The course" />
    </div>
  );
}

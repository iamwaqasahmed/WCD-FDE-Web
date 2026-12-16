import type { Metadata } from "next";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SimulationHome } from "@/components/simulation/SimulationHome";
import { coursePath } from "@/content/routes";

export const metadata: Metadata = {
  title: "The simulation — Al-Waha",
  description:
    "The Al-Waha rehearsal: why the world is generated, how each morning is written in Python, and how to add the next day.",
};

export default function SimulationPage() {
  return (
    <div className="min-h-screen bg-paper">
      <SimulationHome />
      <CourseFooter href={coursePath} label="The course" />
    </div>
  );
}

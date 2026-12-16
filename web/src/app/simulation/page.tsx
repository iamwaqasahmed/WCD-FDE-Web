import type { Metadata } from "next";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SimulationHome } from "@/components/simulation/SimulationHome";
import { coursePath } from "@/content/routes";

export const metadata: Metadata = {
  title: "The simulation — Al-Waha",
  description: "The invented Al-Waha engagement: the ask, the cluster, and how each morning of the rehearsal is built.",
};

export default function SimulationPage() {
  return (
    <div className="min-h-screen bg-paper">
      <SimulationHome />
      <CourseFooter href={coursePath} label="The course" />
    </div>
  );
}

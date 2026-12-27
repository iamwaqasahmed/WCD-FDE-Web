import type { Metadata } from "next";
import { SimulationHome } from "@/components/simulation/SimulationHome";
import { instructorOn } from "@/server/instructor";

export const metadata: Metadata = {
  title: "How the simulation works — Simulated Rehearsal",
  description: "How the invented client, the world, and the twenty mornings are simulated.",
};

export default async function SimulationExplainPage() {
  return <SimulationHome instructor={await instructorOn()} />;
}

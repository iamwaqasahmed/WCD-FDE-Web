import type { Metadata } from "next";
import { SimulationProduct } from "@/components/simulation/SimulationProduct";
import { instructorOn } from "@/server/instructor";
import { simulationRuntimeState } from "@/server/runtime";

export const metadata: Metadata = {
  title: "Simulated Rehearsal — Forward Deployed Engineering",
  description: "How the rehearsal works, then the twenty-day continuation.",
};

export default async function SimulationPage() {
  const runtime = simulationRuntimeState();
  return <SimulationProduct checksAvailable={runtime.checksAvailable} instructor={await instructorOn()} />;
}

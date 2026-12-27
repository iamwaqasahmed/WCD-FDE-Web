import type { Metadata } from "next";
import { SimulationProduct } from "@/components/simulation/SimulationProduct";
import { simulationRuntimeState } from "@/server/runtime";

export const metadata: Metadata = {
  title: "Al-Waha Simulation — Forward Deployed Engineering",
  description: "Twenty mornings with one invented client. Requires local Python 3.12 for checks.",
};

export default function SimulationPage() {
  const runtime = simulationRuntimeState();
  return <SimulationProduct checksAvailable={runtime.checksAvailable} />;
}

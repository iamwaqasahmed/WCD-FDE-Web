import { isHostedEnvironment } from "./hosted-flag";
import { resolvePythonBin } from "./python-bin";

export function simulationRuntimeState(): {
  hosted: boolean;
  checksAvailable: boolean;
  pythonVersion: string | null;
  saleOpen: boolean;
} {
  const hosted = isHostedEnvironment();
  const python = hosted ? null : resolvePythonBin();
  return {
    hosted,
    checksAvailable: !hosted && Boolean(python),
    pythonVersion: python?.version ?? null,
    saleOpen: false,
  };
}

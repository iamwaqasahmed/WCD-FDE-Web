export function simulationRuntimeState(): {
  hosted: boolean;
  checksAvailable: boolean;
  saleOpen: boolean;
} {
  const hosted = process.env.VERCEL === "1" || process.env.VERCEL === "true";
  return {
    hosted,
    checksAvailable: !hosted,
    saleOpen: false,
  };
}

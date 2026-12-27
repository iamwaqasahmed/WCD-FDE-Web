import { simulationRuntimeState } from "@/server/runtime";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    ...simulationRuntimeState(),
    openAccess: true,
  });
}

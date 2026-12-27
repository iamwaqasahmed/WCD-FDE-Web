import { simulationRuntimeState } from "@/server/runtime";
import { grantAllAccess, paymentsLive } from "@/server/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    ...simulationRuntimeState(),
    paymentsLive: paymentsLive(),
    grantAllAccess: grantAllAccess(),
  });
}

import { cardsHome } from "@/server/cards/home";
import { ensureLearner, updateLearner } from "@/server/cards/learner-store";
import { cardsUser, readBody } from "@/server/cards/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  const url = new URL(request.url);
  return Response.json(await cardsHome(gate.user.id, url.searchParams.get("timezone") ?? undefined));
}

export async function POST(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  const body = await readBody(request);
  if (typeof body.timezone === "string") await ensureLearner(gate.user.id, body.timezone);
  if (typeof body.weeklyGoalTarget === "number") {
    await updateLearner(gate.user.id, { weeklyGoalTarget: body.weeklyGoalTarget });
  }
  if (body.diagnosticDone === true) await updateLearner(gate.user.id, { diagnosticDone: true });
  return Response.json(await cardsHome(gate.user.id));
}

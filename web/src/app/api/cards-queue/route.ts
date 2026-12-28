import { buildQueue } from "@/server/cards/queue";
import { ensureLearner, learnerDay } from "@/server/cards/learner-store";
import { readDay } from "@/server/cards/day-store";
import { readStates } from "@/server/cards/state-store";
import { cardsUser } from "@/server/cards/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  const url = new URL(request.url);
  const learner = await ensureLearner(gate.user.id, url.searchParams.get("timezone") ?? undefined);
  const day = learnerDay(learner);
  const today = await readDay(gate.user.id, day.localDate);
  const items = buildQueue({
    mode: url.searchParams.get("mode") ?? "sitting",
    queueKind: url.searchParams.get("queueKind"),
    topicSlug: url.searchParams.get("topicSlug"),
    clusterId: url.searchParams.get("clusterId"),
    states: await readStates(gate.user.id),
    now: new Date(),
    newRemaining: Math.max(0, learner.newCardsPerDay - today.new_introduced),
    limit: Number(url.searchParams.get("limit") ?? 12),
  });
  return Response.json({ items });
}

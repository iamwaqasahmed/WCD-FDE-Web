import { findCard, publicCard } from "@/content/cards/catalog";
import { cardsUser } from "@/server/cards/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  const cardId = new URL(request.url).searchParams.get("id");
  const card = cardId ? findCard(cardId) : undefined;
  if (!card) return Response.json({ error: "Unknown card." }, { status: 400 });
  return Response.json({ card: publicCard(card) });
}

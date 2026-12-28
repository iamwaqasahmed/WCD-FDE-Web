import { cardCatalog, catalogTopics } from "@/content/cards/catalog";
import { products } from "@/content/products";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    product: products.cards,
    decks: cardCatalog.map((deck) => ({
      deckId: deck.deckId,
      title: deck.title,
      topicHref: deck.topicHref,
      cardCount: deck.cards.length,
      written: deck.cards.length > 0,
      cards: deck.cards.map((card) => ({
        cardId: card.cardId,
        type: card.type,
        topicSlug: card.topicSlug,
        title: card.title,
        fixture: false,
      })),
    })),
    topics: catalogTopics(),
  });
}

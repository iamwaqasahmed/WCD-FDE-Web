import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import { cardCatalog } from "@/content/cards/catalog";
import { cardsDeckPath } from "@/content/cards/routes";

export function CardsPane({ active }: { active?: string }) {
  return (
    <PaneGroup label="Binders">
      {cardCatalog.map((deck) => (
        <PaneItem
          key={deck.deckId}
          href={cardsDeckPath(deck.deckId)}
          current={active === deck.deckId}
          title={deck.title}
          detail={deck.cards.length ? `${deck.cards.length} cards` : "No cards yet"}
        />
      ))}
    </PaneGroup>
  );
}

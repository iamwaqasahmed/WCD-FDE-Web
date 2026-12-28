import Link from "next/link";
import { PageIntro } from "@/components/read/PageIntro";
import { cardCatalog } from "@/content/cards/catalog";
import { cardsDeckPath } from "@/content/cards/routes";
import { CardsFrame } from "./CardsFrame";

export function CardsBinder() {
  return (
    <CardsFrame place="Binder">
      <main className="read-page pb-16">
        <PageIntro kicker="Cards" title="Thirteen binders" dek="Each cluster is a binder. Topics stay open. A binder is progress, not a lock." />
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {cardCatalog.map((deck) => (
            <li key={deck.deckId} className="py-4">
              <Link href={cardsDeckPath(deck.deckId)} className="font-semibold text-pine hover:underline">
                {deck.title}
              </Link>
              <p className="mt-1 text-sm text-ink-soft">
                {deck.cards.length ? `${deck.cards.length} cards` : "No cards yet"}
              </p>
            </li>
          ))}
        </ul>
      </main>
    </CardsFrame>
  );
}

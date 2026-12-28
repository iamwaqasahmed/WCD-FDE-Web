import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/read/PageIntro";
import { catalogTopics, findDeck } from "@/content/cards/catalog";
import { cardsChallengePath, cardsTopicPath } from "@/content/cards/routes";
import { CardsFrame } from "./CardsFrame";
import { StartSitting } from "./StartSitting";

export function CardsDeck({ deckId }: { deckId: string }) {
  const deck = findDeck(deckId);
  if (!deck) notFound();
  const topics = catalogTopics().filter((topic) => topic.clusterId === deck.clusterId);
  const hasGate = deck.cards.some((card) => card.type === "go_pause_refuse");
  const hasHunt = deck.cards.some((card) => card.type === "spot_weak_work");
  return (
    <CardsFrame place="Binder" activeDeck={deck.deckId}>
      <main className="read-page pb-16">
        <PageIntro kicker="Binder" title={deck.title} dek={`${deck.cards.length} cards across ${topics.length} topics.`} />
        <div className="mt-6 flex flex-wrap gap-2">
          <StartSitting label="Sit this deck" body={{ mode: "free", queueKind: "deck", clusterId: deck.deckId }} />
          {hasGate ? <StartSitting label="Field call" body={{ mode: "field_call", clusterId: deck.deckId }} variant="quiet" /> : null}
          {hasHunt ? <StartSitting label="Weak-work hunt" body={{ mode: "hunt", clusterId: deck.deckId }} variant="quiet" /> : null}
          <StartSitting label="Cluster challenge" body={{ mode: "cluster_challenge", clusterId: deck.deckId }} variant="quiet" />
        </div>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {topics.map((topic) => {
            const count = deck.cards.filter((card) => card.topicSlug === topic.slug).length;
            return (
              <li key={topic.slug} className="py-4">
                <Link href={cardsTopicPath(topic.slug)} className="font-semibold text-pine hover:underline">
                  {topic.id} {topic.title}
                </Link>
                <p className="mt-1 text-sm text-ink-soft">{count} cards</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm">
          <Link href={cardsChallengePath(deck.deckId)} className="font-semibold text-pine hover:underline">
            Open the cluster challenge page
          </Link>
        </p>
      </main>
    </CardsFrame>
  );
}

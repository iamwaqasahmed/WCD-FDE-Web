import { CardsDeck } from "@/components/cards/CardsDeck";

export default async function CardsDeckPage({ params }: { params: Promise<{ deckId: string }> }) {
  const { deckId } = await params;
  return <CardsDeck deckId={deckId} />;
}

import { CardsFrame } from "@/components/cards/CardsFrame";
import { SittingPlayer } from "@/components/cards/SittingPlayer";

export default async function CardsChallengePage({ params }: { params: Promise<{ clusterId: string }> }) {
  const { clusterId } = await params;
  return (
    <CardsFrame place="Table" sitting>
      <SittingPlayer start={{ mode: "cluster_challenge", clusterId }} />
    </CardsFrame>
  );
}

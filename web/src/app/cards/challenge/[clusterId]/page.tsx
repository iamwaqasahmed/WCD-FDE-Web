import { SittingPlayer } from "@/components/cards/SittingPlayer";

export default async function CardsChallengePage({ params }: { params: Promise<{ clusterId: string }> }) {
  const { clusterId } = await params;
  return <SittingPlayer start={{ mode: "cluster_challenge", clusterId }} />;
}

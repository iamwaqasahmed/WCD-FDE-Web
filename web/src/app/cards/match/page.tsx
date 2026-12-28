import { CardsFrame } from "@/components/cards/CardsFrame";
import { SittingPlayer } from "@/components/cards/SittingPlayer";

export default function CardsMatchPage() {
  return (
    <CardsFrame place="Table" sitting>
      <SittingPlayer start={{ mode: "match" }} />
    </CardsFrame>
  );
}
